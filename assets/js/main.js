(function () {
  "use strict";

  const state = {
    data: null,
    currentTag: "All",
    mode: "dark",
    projectFilterBound: false,
    aboutTitleTimer: null
  };

  function applyDesignTokens() {
    const config = window.PORTFOLIO_CONFIG || {};
    const design = config.design || {};
    const root = document.documentElement;
    const colors = design.colors || {};
    const fonts = design.fonts || {};
    const layout = design.layout || {};

    root.style.setProperty("--accent", colors.accent || "#20c997");
    root.style.setProperty("--accent-alt", colors.accentAlt || "#7c5cff");
    root.style.setProperty("--accent-xr", colors.accentTertiary || "#00FFA3");
    root.style.setProperty("--bg-dark", colors.bgDark || "#0d1117");
    root.style.setProperty("--surface-dark", colors.surfaceDark || "#161b22");
    root.style.setProperty("--text-dark", colors.textDark || "#e6edf3");
    root.style.setProperty("--bg-light", colors.bgLight || "#f8fafc");
    root.style.setProperty("--surface-light", colors.surfaceLight || "#ffffff");
    root.style.setProperty("--text-light", colors.textLight || "#0f172a");
    root.style.setProperty("--font-body", fonts.body || "Inter, Segoe UI, Arial, sans-serif");
    root.style.setProperty("--font-heading", fonts.heading || "Sora, Segoe UI, Arial, sans-serif");
    root.style.setProperty("--container-width", layout.containerWidth || "1120px");
    root.style.setProperty("--card-radius", layout.cardRadius || "14px");
  }

  function setMeta(name, content) {
    if (!content) {
      return;
    }
    const element = document.querySelector('meta[name="' + name + '"]');
    if (element) {
      element.setAttribute("content", content);
    }
  }

  function setProperty(name, content) {
    if (!content) {
      return;
    }
    const element = document.querySelector('meta[property="' + name + '"]');
    if (element) {
      element.setAttribute("content", content);
    }
  }

  function setSEO(data) {
    // Home and portfolio carry their own hand-written title and description for search.
    if (document.body.dataset.page) {
      return;
    }
    const site = data.site || {};
    const seo = site.seo || {};
    const title = site.name ? site.name + " | " + site.title : "Developer Portfolio";
    document.title = title;
    setMeta("description", seo.description || "");
    setMeta("keywords", seo.keywords || "");
    setProperty("og:title", title);
    setProperty("og:description", seo.description || "");
    setProperty("og:image", seo.ogImage || "");
  }

  function iconMarkup(type) {
    const icons = {
      user:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M20 21a8 8 0 0 0-16 0'></path><circle cx='12' cy='8' r='4'></circle></svg>",
      trophy:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M8 4h8v3a4 4 0 0 1-8 0z'></path><path d='M6 7H4a3 3 0 0 0 3 3'></path><path d='M18 7h2a3 3 0 0 1-3 3'></path><path d='M12 11v4'></path><path d='M9 21h6'></path><path d='M10 15h4a2 2 0 0 1-2 2 2 2 0 0 1-2-2z'></path></svg>",
      badge:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='9' r='5'></circle><path d='m9.5 14 1.1 6L12 18.6 13.4 20l1.1-6'></path><path d='m10.2 9.2 1.1 1.1 2.5-2.5'></path></svg>",
      linkedin:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><rect x='3.5' y='3.5' width='17' height='17' rx='3'></rect><path d='M8 10v6'></path><circle cx='8' cy='7.6' r='0.9'></circle><path d='M12 16v-3.2a1.8 1.8 0 0 1 3.6 0V16'></path></svg>",
      github:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M9 18c-3 1-3-1.5-4.3-1.8'></path><path d='M15 18v-2.3c0-.8.1-1.3-.4-1.8 1.7-.2 3.4-.8 3.4-3.5 0-.8-.3-1.4-.8-1.9.1-.2.4-1-.1-2.1 0 0-.6-.2-2 .8a7 7 0 0 0-3.8 0c-1.4-1-2-.8-2-.8-.5 1.1-.2 1.9-.1 2.1-.5.5-.8 1.1-.8 1.9 0 2.7 1.7 3.3 3.4 3.5-.5.5-.5 1-.5 1.8V18'></path><path d='M12 3a9 9 0 0 0-2.8 17.6'></path><path d='M12 3a9 9 0 0 1 2.8 17.6'></path></svg>",
      youtube:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><rect x='3' y='6' width='18' height='12' rx='4'></rect><path d='m11 10 4 2-4 2z'></path></svg>",
      instagram:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><rect x='4' y='4' width='16' height='16' rx='4'></rect><circle cx='12' cy='12' r='3.5'></circle><circle cx='17.2' cy='6.8' r='0.9'></circle></svg>",
      x:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M4 4h4.2l4.1 5.5L16.5 4H20l-6 6.5L20.3 20h-4.2l-4.5-6-4.8 6H3l6.3-7.3z'></path></svg>",
      facebook:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><rect x='4' y='4' width='16' height='16' rx='3'></rect><path d='M13.2 20v-6.1h2.1l.3-2.3h-2.4v-1.4c0-.7.2-1.2 1.2-1.2h1.3V6.9a18 18 0 0 0-1.9-.1c-1.9 0-3.2 1.1-3.2 3.3v1.5H8.8v2.3h1.8V20'></path></svg>",
      tiktok:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M14.5 4c.4 1.9 1.5 3.2 3.5 3.6v2.8a7 7 0 0 1-3.5-1.1V15a4.5 4.5 0 1 1-4.5-4.5c.4 0 .8.1 1.2.2v2.8a2 2 0 1 0 1.8 2V4z'></path></svg>",
      globe:
        "<svg viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='9'></circle><path d='M3 12h18'></path><path d='M12 3a14 14 0 0 1 0 18'></path><path d='M12 3a14 14 0 0 0 0 18'></path></svg>"
    };
    return "<span class='ui-icon ui-icon-" + type + "'>" + (icons[type] || icons.globe) + "</span>";
  }

  function getSocialIconType(item) {
    const text = (String((item && item.label) || "") + " " + String((item && item.url) || "")).toLowerCase();
    if (text.includes("linkedin")) return "linkedin";
    if (text.includes("github")) return "github";
    if (text.includes("youtube") || text.includes("youtu.be")) return "youtube";
    if (text.includes("instagram")) return "instagram";
    if (text.includes("twitter") || text.includes("x.com")) return "x";
    if (text.includes("facebook") || text.includes("fb.com")) return "facebook";
    if (text.includes("tiktok")) return "tiktok";
    return "globe";
  }

  function renderNavigation(data) {
    const navList = document.querySelector("[data-nav-list]");
    // Pages with navigation written in their HTML keep it (crawlable, page-specific).
    if (!navList || navList.children.length > 0) {
      return;
    }
    navList.innerHTML = data.navigation
      .map(function (item) {
        return '<a href="' + item.target + '">' + item.label + "</a>";
      })
      .join("");
  }

  function toggleSectionVisibility(data) {
    const sectionMap = {};
    data.sections.forEach(function (section) {
      sectionMap[section.id] = section;
    });

    document.querySelectorAll("[data-section-id]").forEach(function (sectionNode) {
      const id = sectionNode.dataset.sectionId;
      const config = sectionMap[id];
      if (!config || config.enabled !== true) {
        sectionNode.hidden = true;
      } else {
        sectionNode.hidden = false;
        sectionNode.style.order = String(config.order || 0);
      }
    });
  }

  function renderCustomSections(data) {
    const root = document.querySelector("[data-root]");
    if (!root) {
      return;
    }

    root.querySelectorAll("[data-custom='true']").forEach(function (node) {
      node.remove();
    });

    const builtIn = new Set([
      "hero",
      "featured",
      "about",
      "services",
      "projects",
      "skills",
      "experience",
      "achievements",
      "testimonials",
      "certifications",
      "contact",
      "social",
      "process",
      "why",
      "engagement",
      "faq"
    ]);
    (data.sections || []).forEach(function (sectionMeta) {
      if (builtIn.has(sectionMeta.id)) {
        return;
      }
      const content = (data.customSections || []).find(function (entry) {
        return entry.id === sectionMeta.id;
      });
      const section = document.createElement("section");
      section.className = "container";
      section.dataset.sectionId = sectionMeta.id;
      section.dataset.custom = "true";
      section.id = sectionMeta.id;
      section.innerHTML =
        "<h2 class='section-heading'>" + (sectionMeta.title || sectionMeta.id) + "</h2>" +
        "<p>" + ((content && content.content) || "Add content from edit panel.") + "</p>";
      root.appendChild(section);
    });
  }

  function renderHero(data) {
    const site = data.site || {};
    const nameNode = document.querySelector("[data-hero-name]");
    const titleNode = document.querySelector("[data-hero-title]");
    const introNode = document.querySelector("[data-hero-intro]");
    const ctaPortfolioNode = document.querySelector("[data-hero-cta-portfolio]");
    const ctaHireNode = document.querySelector("[data-hero-cta-hire]");
    const ctaContactNode = document.querySelector("[data-hero-cta-contact]");
    const metaNode = document.querySelector("[data-hero-meta]");

    if (nameNode) {
      nameNode.textContent = site.name || "";
    }
    if (titleNode) {
      titleNode.textContent = site.title || "";
    }
    if (introNode) {
      introNode.textContent = site.intro || "";
    }
    if (metaNode) {
      metaNode.textContent = (site.location || "") + (site.experienceYears ? " • " + site.experienceYears + " Experience" : "");
    }
    if (ctaPortfolioNode) {
      ctaPortfolioNode.textContent = "View Work";
      ctaPortfolioNode.setAttribute("href", "#featured");
    }
    if (ctaHireNode) {
      ctaHireNode.textContent = "Hire Me";
      ctaHireNode.setAttribute("href", (data.contact && data.contact.hireUrl) || "#contact");
    }
    if (ctaContactNode) {
      ctaContactNode.textContent = "Contact Me";
      ctaContactNode.setAttribute("href", "#contact");
    }

    const brandNode = document.querySelector("[data-brand]");
    if (brandNode && site.name) {
      brandNode.textContent = site.name;
    }

    const resumeNode = document.querySelector("[data-hero-resume]");
    if (resumeNode) {
      const resumeUrl = site.resumeUrl || "";
      if (resumeUrl) {
        resumeNode.setAttribute("href", resumeUrl);
        resumeNode.setAttribute("download", "");
        resumeNode.hidden = false;
      } else {
        resumeNode.hidden = true;
      }
    }

    const availabilityNode = document.querySelector("[data-hero-availability]");
    if (availabilityNode) {
      const availability = site.availability || (data.contact && data.contact.availability) || "";
      if (availability) {
        availabilityNode.textContent = availability;
        availabilityNode.hidden = false;
      } else {
        availabilityNode.hidden = true;
      }
    }
  }

  function renderAbout(data) {
    const aboutNode = document.querySelector("[data-about-content]");
    if (aboutNode) {
      aboutNode.textContent = (data.site && data.site.about) || "";
    }
  }

  function setupAboutRotatingTitle(data) {
    const titleNode = document.querySelector("[data-about-rotating-title]");
    if (!titleNode) {
      return;
    }

    if (state.aboutTitleTimer) {
      clearTimeout(state.aboutTitleTimer);
      state.aboutTitleTimer = null;
    }

    const site = data.site || {};
    const titles = Array.isArray(site.rotatingTitles) && site.rotatingTitles.length > 0
      ? site.rotatingTitles
      : ["Unity XR Developer", "Unity VR Multiplayer Developer", "Spatial Computing Developer"];

    const cleanTitles = titles
      .map(function (item) {
        return String(item || "").trim();
      })
      .filter(function (item) {
        return item.length > 0;
      });

    if (cleanTitles.length === 0) {
      titleNode.textContent = "";
      return;
    }

    let titleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const currentTitle = cleanTitles[titleIndex];

      if (!deleting) {
        charIndex += 1;
        titleNode.textContent = currentTitle.slice(0, charIndex);
        if (charIndex >= currentTitle.length) {
          deleting = true;
          state.aboutTitleTimer = setTimeout(tick, 1300);
          return;
        }
        state.aboutTitleTimer = setTimeout(tick, 70);
        return;
      }

      charIndex -= 1;
      titleNode.textContent = currentTitle.slice(0, Math.max(charIndex, 0));
      if (charIndex <= 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % cleanTitles.length;
        state.aboutTitleTimer = setTimeout(tick, 280);
        return;
      }
      state.aboutTitleTimer = setTimeout(tick, 35);
    }

    tick();
  }

  function renderServices(data) {
    const node = document.querySelector("[data-services-grid]");
    if (!node) {
      return;
    }
    node.innerHTML = (data.services || [])
      .map(function (service) {
        return (
          "<li class='service-line'>" +
          "<span class='service-line-title'>" + service.title + "</span>" +
          "<span class='service-line-desc'>" + shortenService(service.description) + "</span>" +
          "</li>"
        );
      })
      .join("");
  }

  // Services used to be six tall cards (~1450px). Recruiters scroll past it to reach
  // the work, so it is now a compact list — first clause of each description only.
  function shortenService(text) {
    const value = String(text || "").trim();
    if (!value) {
      return "";
    }
    const cut = value.split(/,| including | using | such as /i)[0].trim();
    const short = cut.length > 4 ? cut : value;
    return short.replace(/\.$/, "");
  }

  // Events go through analytics.js (loaded on every page); a no-op if it isn't present.
  // Visitor-facing text this script writes itself. The translated home pages (/de/, /fr/)
  // pick theirs by <html lang>; a missing language or key falls back to English.
  const UI_TEXT = {
    en: {
      formInvalid: "Please fill in your name, a valid email, the service and project details.",
      formSending: "Sending…",
      formSent: "Thanks — your brief was sent. I'll reply by email.",
      formFailed: "Sorry, the form couldn't send — your brief is ready below, please email it to me at {email}.",
      copied: "Copied — paste into an email to {email}",
      copyFailed: "Copy failed — email {email}",
      videoHire: "Build something like this",
      videoClose: "Close",
      reviewsLink: "Read all reviews →",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode"
    },
    de: {
      formInvalid: "Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse, die Leistung und eine Projektbeschreibung an.",
      formSending: "Wird gesendet…",
      formSent: "Danke — Ihre Anfrage ist angekommen. Ich antworte per E-Mail.",
      formFailed: "Das Formular konnte leider nicht gesendet werden. Ihre Anfrage steht unten bereit — bitte senden Sie sie per E-Mail an {email}.",
      copied: "Kopiert — fügen Sie den Text in eine E-Mail an {email} ein",
      copyFailed: "Kopieren fehlgeschlagen — schreiben Sie an {email}",
      videoHire: "So etwas entwickeln lassen",
      videoClose: "Schließen",
      reviewsLink: "Alle Bewertungen lesen →",
      themeToLight: "Zum hellen Design wechseln",
      themeToDark: "Zum dunklen Design wechseln"
    },
    fr: {
      formInvalid: "Merci d'indiquer votre nom, une adresse e-mail valide, le service et la description du projet.",
      formSending: "Envoi en cours…",
      formSent: "Merci — votre demande a bien été envoyée. Je vous réponds par e-mail.",
      formFailed: "Le formulaire n'a pas pu être envoyé. Votre demande est prête ci-dessous : merci de me l'envoyer par e-mail à {email}.",
      copied: "Copié — collez le texte dans un e-mail à {email}",
      copyFailed: "La copie a échoué — écrivez-moi à {email}",
      videoHire: "Créer un projet similaire",
      videoClose: "Fermer",
      reviewsLink: "Lire tous les avis →",
      themeToLight: "Passer au thème clair",
      themeToDark: "Passer au thème sombre"
    }
  };

  function uiText(key, email) {
    const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    const text = (UI_TEXT[lang] && UI_TEXT[lang][key]) || UI_TEXT.en[key];
    return text.replace("{email}", email || "");
  }

  function track(name, props) {
    if (window.SiteAnalytics) {
      window.SiteAnalytics.track(name, props);
    }
  }

  // ---- Project brief form ----

  // With contact.formEndpoint set (e.g. a Formspree URL) the brief is posted directly.
  // Without one it is composed into an email the visitor opens or copies — mailto alone
  // silently does nothing on computers without a mail app, so it is never the only path.
  function setupBriefForm(data) {
    const form = document.querySelector("[data-brief-form]");
    if (!form) {
      return;
    }
    const contact = data.contact || {};
    const email = String(contact.email || "").trim();
    const serviceSelect = form.querySelector("[data-brief-services]");
    const status = form.querySelector("[data-brief-status]");
    const ready = form.querySelector("[data-brief-ready]");

    function pickService(value) {
      if (!serviceSelect || !value) {
        return;
      }
      const match = Array.from(serviceSelect.options).find(function (option) {
        return option.value === value || option.text === value;
      });
      if (match) {
        serviceSelect.value = match.value;
      }
    }

    // Service pages link here as index.html?service=<name>#contact.
    pickService(new URLSearchParams(window.location.search).get("service"));

    document.addEventListener("click", function (event) {
      const pick = event.target.closest("[data-pick-service]");
      if (pick) {
        pickService(pick.dataset.pickService);
      }
    });

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (ready) {
        ready.hidden = true;
      }
      if (!form.checkValidity()) {
        form.reportValidity();
        status.textContent = uiText("formInvalid");
        return;
      }
      const fields = Object.fromEntries(new FormData(form).entries());
      const endpoint = String(contact.formEndpoint || "").trim();
      const subject = "Project inquiry: " + (fields.service || "Unity VR project") + " — " + fields.name;

      // Honeypot: people never see this field, simple bots fill it. Pretend success, send nothing.
      if (fields._gotcha) {
        form.reset();
        status.textContent = uiText("formSent");
        return;
      }
      delete fields._gotcha;

      // The brief as an email the visitor can send themselves. Used when there is no
      // endpoint, and again when a POST fails — otherwise a failed send silently throws
      // away everything they just typed.
      function offerEmailFallback() {
        const body = [
          "Name: " + fields.name,
          "Email: " + fields.email,
          "Service: " + (fields.service || "-"),
          "Budget: " + (fields.budget || "-"),
          "Timeline: " + (fields.timeline || "-"),
          "",
          fields.message
        ].join("\n");
        const mailto = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

        if (!ready) {
          return;
        }
        ready.querySelector("[data-brief-mailto]").setAttribute("href", mailto);
        const copy = ready.querySelector("[data-brief-copy]");
        copy.onclick = async function () {
          const text = "To: " + email + "\nSubject: " + subject + "\n\n" + body;
          let copied = false;
          try {
            await navigator.clipboard.writeText(text);
            copied = true;
          } catch (_error) {
            // Clipboard API can be blocked (permissions, embedded browsers): fall back to a selection copy.
            const area = document.createElement("textarea");
            area.value = text;
            area.setAttribute("readonly", "");
            area.style.position = "fixed";
            area.style.opacity = "0";
            document.body.appendChild(area);
            area.select();
            try {
              copied = document.execCommand("copy");
            } catch (_fallbackError) {
              copied = false;
            }
            area.remove();
          }
          copy.textContent = uiText(copied ? "copied" : "copyFailed", email);
          if (copied) {
            track("lead_brief_copied", { service: fields.service || "" });
          }
        };
        ready.hidden = false;
      }

      if (endpoint) {
        status.textContent = uiText("formSending");
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            // _subject sets the notification email's subject on Formspree-style services.
            body: JSON.stringify(Object.assign({ _subject: subject }, fields))
          });
          if (!response.ok) {
            throw new Error("HTTP " + response.status);
          }
          form.reset();
          status.textContent = uiText("formSent");
          track("generate_lead", { service: fields.service || "", budget: fields.budget || "", method: "form" });
          return;
        } catch (_error) {
          status.textContent = uiText("formFailed", email);
          offerEmailFallback();
          track("lead_error", { method: "form" });
          return;
        }
      }

      status.textContent = "";
      offerEmailFallback();
      // Not a lead yet: nothing has been sent. Only a successful form POST counts as generate_lead;
      // opening the email app is tracked separately (lead_email_app_opened) as intent.
      track("lead_brief_prepared", { service: fields.service || "", budget: fields.budget || "" });
    });
  }

  function getDriveId(url) {
    const value = String(url || "");
    const match = value.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i) || value.match(/[?&]id=([^&#]+)/i);
    return match ? match[1] : "";
  }

  // Demo videos open in an on-page player instead of sending the client off to Drive.
  function setupVideoModal() {
    let dialog = null;

    function open(url, title) {
      const driveId = getDriveId(url);
      if (!driveId || typeof HTMLDialogElement === "undefined") {
        window.open(url, "_blank", "noopener");
        return;
      }
      if (!dialog) {
        dialog = document.createElement("dialog");
        dialog.className = "video-modal";
        dialog.innerHTML =
          "<div class='video-modal-frame'><iframe allow='autoplay; fullscreen' allowfullscreen></iframe></div>" +
          "<div class='video-modal-bar'><span data-video-title></span>" +
          "<div class='project-actions'><a class='btn btn-primary btn-sm' href='#contact' data-video-hire>" + escapeHtml(uiText("videoHire")) + "</a>" +
          "<button class='btn btn-ghost btn-sm' type='button' data-video-close>" + escapeHtml(uiText("videoClose")) + "</button></div></div>";
        document.body.appendChild(dialog);
        // Clearing the iframe stops playback. Done directly for clicks; the close event
        // covers the Escape key (its dispatch is asynchronous and can be delayed).
        const stop = function () {
          dialog.querySelector("iframe").src = "about:blank";
        };
        dialog.addEventListener("click", function (event) {
          if (event.target === dialog || event.target.closest("[data-video-close]") || event.target.closest("[data-video-hire]")) {
            stop();
            dialog.close();
          }
        });
        dialog.addEventListener("close", stop);
        if (document.body.dataset.page !== "hire") {
          dialog.querySelector("[data-video-hire]").setAttribute(
            "href",
            (window.PortfolioStore.getPagePath("index") || "./") + "#contact"
          );
        }
      }
      dialog.querySelector("iframe").src = "https://drive.google.com/file/d/" + driveId + "/preview";
      dialog.querySelector("[data-video-title]").textContent = title || "";
      dialog.showModal();
    }

    document.addEventListener("click", function (event) {
      const trigger = event.target.closest("[data-play-video]");
      if (!trigger) {
        return;
      }
      event.preventDefault();
      open(trigger.dataset.playVideo, trigger.dataset.videoTitle);
    });
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function getFeaturedProjects(data) {
    const flagged = (data.projects || []).filter(function (project) {
      return project.featured === true;
    });
    flagged.sort(function (a, b) {
      return (a.featuredOrder || 99) - (b.featuredOrder || 99);
    });
    return flagged.slice(0, 3);
  }

  // Large auto-playing cards. A local muted clip is the goal: it paints in-place with
  // no click and no third-party frame. Falls back to a poster image (set explicitly, the
  // first screenshot, or the Drive video's own thumbnail) that opens the demo on-page.
  function renderFeaturedMedia(project) {
    const clip = String(project.clip || "").trim();
    const demo = (project.videos || [])[0] || "";
    const driveId = getDriveId(demo);
    const poster = String(project.poster || "").trim() ||
      String((project.images || [])[0] || "").trim() ||
      (driveId ? "https://drive.google.com/thumbnail?id=" + driveId + "&sz=w1280" : "");

    if (clip) {
      return (
        "<video class='featured-video' muted loop playsinline preload='none'" +
        (poster ? " poster='" + escapeHtml(poster) + "'" : "") +
        " aria-label='" + escapeHtml(project.title) + " gameplay clip'>" +
        "<source src='" + escapeHtml(clip) + "' type='video/mp4'>" +
        "</video>"
      );
    }

    if (poster) {
      const image =
        "<img class='featured-poster' src='" + escapeHtml(poster) + "' alt='" +
        escapeHtml(project.title) + " screenshot' loading='lazy' decoding='async' referrerpolicy='no-referrer'" +
        " onerror=\"this.closest('.featured-media').classList.add('is-missing')\">";
      if (!demo) {
        return image;
      }
      return (
        "<button type='button' class='featured-play' data-play-video='" + escapeHtml(demo) +
        "' data-video-title='" + escapeHtml(project.title) + "'>" + image +
        "<span class='featured-play-badge'><span aria-hidden='true'>▶</span> Watch demo</span>" +
        "</button>"
      );
    }

    return (
      "<div class='featured-media-empty'>" +
      "<span class='featured-media-empty-icon' aria-hidden='true'>▶</span>" +
      "<p>Demo clip coming soon</p>" +
      (demo
        ? "<a class='btn btn-ghost btn-sm' href='" + escapeHtml(demo) +
          "' target='_blank' rel='noopener'>Watch on Drive</a>"
        : "") +
      "</div>"
    );
  }

  function renderFeaturedProjects(data) {
    const grid = document.querySelector("[data-featured-grid]");
    const section = document.querySelector("[data-section-id='featured']");
    if (!grid) {
      return;
    }

    const featured = getFeaturedProjects(data);
    if (featured.length === 0) {
      if (section) {
        section.hidden = true;
      }
      return;
    }

    grid.innerHTML = featured
      .map(function (project) {
        const demo = (project.videos || [])[0] || "";
        return (
          "<article class='featured-card reveal'>" +
          "<div class='featured-media'>" + renderFeaturedMedia(project) + "</div>" +
          "<div class='featured-body'>" +
          "<p class='featured-kicker'>" + escapeHtml(project.type || "Project") + "</p>" +
          "<h3>" + escapeHtml(project.title) + "</h3>" +
          (project.highlight
            ? "<p class='featured-highlight'>" + escapeHtml(project.highlight) + "</p>"
            : "") +
          "<p class='featured-desc'>" + escapeHtml(project.description) + "</p>" +
          "<p class='tech-row'>" +
          (project.technologies || []).slice(0, 4).map(function (tech) {
            return "<span>" + escapeHtml(tech) + "</span>";
          }).join("") +
          "</p>" +
          "<div class='project-actions'>" +
          "<a class='btn btn-secondary' href='" +
          window.PortfolioStore.getProjectPageHref(project.slug) + "'>Project details</a>" +
          (demo
            ? "<a class='btn btn-ghost' href='" + escapeHtml(demo) + "' data-play-video='" + escapeHtml(demo) +
              "' data-video-title='" + escapeHtml(project.title) + "'>Watch Demo</a>"
            : "") +
          "</div></div></article>"
        );
      })
      .join("");

    setupFeaturedVideoPlayback(grid);
  }

  // Only decode and play a clip while it is actually on screen, so three videos do not
  // burn CPU for the whole visit. Reduced-motion users get the poster frame and controls.
  function setupFeaturedVideoPlayback(grid) {
    const videos = grid.querySelectorAll(".featured-video");
    if (videos.length === 0) {
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      videos.forEach(function (video) {
        video.setAttribute("controls", "");
        video.preload = "metadata";
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.muted = true;
            if (video.preload !== "auto") {
              video.preload = "auto";
              video.load();
            }
            const attempt = video.play();
            if (attempt && typeof attempt.catch === "function") {
              // Autoplay can still be refused (battery saver, iOS Low Power Mode).
              attempt.catch(function () {
                video.setAttribute("controls", "");
              });
            }
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 }
    );

    videos.forEach(function (video) {
      video.muted = true;
      observer.observe(video);
    });
  }

  function renderSkills(data) {
    const skillsGrid = document.querySelector("[data-skills-grid]");
    if (!skillsGrid) {
      return;
    }
    const iconMap = {
      unity: "🎮",
      "construct 3": "🧩",
      "c#": "⌘",
      "c++": "⚙",
      "oculus sdk": "🥽",
      "ar foundation": "📱",
      openxr: "XR",
      webxr: "🌐",
      steamvr: "🕶",
      arcore: "📍",
      "photon pun 2": "🔗",
      "unity netcode": "🛰",
      "unity relay": "📡",
      "gpu instancing": "⚡",
      addressables: "📦",
      "asset bundles": "🗂",
      "memory profiling": "📈",
      "frame rate optimization": "FPS",
      git: "⑂",
      jira: "✓",
      blender: "🧊",
      fmod: "🎧"
    };

    function getSkillIcon(label) {
      const key = String(label || "").toLowerCase().trim();
      return iconMap[key] || "◆";
    }

    const categories = (data.skillCategories || []).filter(function (item) {
      return item && item.title;
    });

    // Categories may list their skills inline (items) or each skill may name its
    // category id — the JSON uses the latter.
    function skillsInGroup(group) {
      if (Array.isArray(group.items) && group.items.length > 0) {
        return group.items;
      }
      return (data.skills || [])
        .filter(function (skill) {
          return skill.category === group.id;
        })
        .map(function (skill) {
          return skill.name;
        });
    }

    if (categories.length > 0) {
      skillsGrid.innerHTML = categories
        .map(function (group) {
          return (
            "<article class='skill-category reveal'>" +
            "<h3>" + group.title + "</h3>" +
            "<ul>" +
            skillsInGroup(group).map(function (item) {
              return (
                "<li>" +
                "<span class='skill-icon' aria-hidden='true'>" + getSkillIcon(item) + "</span>" +
                "<span>" + item + "</span>" +
                "</li>"
              );
            }).join("") +
            "</ul>" +
            "</article>"
          );
        })
        .join("");
      return;
    }

    skillsGrid.innerHTML = data.skills
      .map(function (skill) {
        return (
          "<article class='skill-item'>" +
          "<header><h3>" + skill.name + "</h3><span>" + skill.level + "%</span></header>" +
          "<div class='skill-meter'><div class='skill-meter-fill' style='width:" +
          skill.level +
          "%'></div></div>" +
          "</article>"
        );
      })
      .join("");
  }

  function collectTags(projects) {
    const tags = new Set();
    projects.forEach(function (project) {
      (project.tags || []).forEach(function (tag) {
        tags.add(tag);
      });
    });
    return Array.from(tags);
  }

  function getListedProjects() {
    return state.data.projects.filter(function (project) {
      return project.listed;
    });
  }

  function getFilteredProjects() {
    if (state.currentTag === "All") {
      return getListedProjects();
    }
    return getListedProjects().filter(function (project) {
      return (project.tags || []).includes(state.currentTag);
    });
  }

  // A thumbnail that opens the on-page player: one Drive iframe per card made the
  // portfolio load ~16 embedded players up front.
  function renderProjectCards(projects) {
    const projectsGrid = document.querySelector("[data-project-grid]");
    if (!projectsGrid) {
      return;
    }
    projectsGrid.innerHTML = projects
      .map(function (project) {
        const hasDetails = Object.keys(project.projectDetails || {}).length > 0;
        return (
          "<article class='project-card reveal'>" +
          "<div class='project-slider-frame featured-media'>" + renderFeaturedMedia(project) + "</div>" +
          "<div class='project-card-body'>" +
          "<p class='tag-row'>" +
          ["Type: " + (project.type || "Game"), ...(project.tags || [])].map(function (tag) {
            return "<span>" + tag + "</span>";
          }).join("") +
          "</p>" +
          "<h3>" + project.title + "</h3>" +
          "<p>" + project.description + "</p>" +
          "<p class='tech-row'>" + (project.technologies || []).slice(0, 4).map(function (tech) { return "<span>" + tech + "</span>"; }).join("") + "</p>" +
          "<div class='project-actions'>" +
          (hasDetails
            ? "<a class='btn btn-secondary' href='" + window.PortfolioStore.getProjectPageHref(project.slug) + "'>Details</a>"
            : "") +
          (project.demo ? "<a class='btn btn-ghost' href='" + project.demo + "' target='_blank' rel='noopener'>Live Demo</a>" : "") +
          (project.playStore ? "<a class='btn btn-ghost' href='" + project.playStore + "' target='_blank' rel='noopener'>Store page</a>" : "") +
          "</div></div></article>"
        );
      })
      .join("");
  }

  function renderProjectFilters(data) {
    const filterWrap = document.querySelector("[data-project-filters]");
    if (!filterWrap) {
      return;
    }
    const tags = ["All"].concat(collectTags(getListedProjects()));
    filterWrap.innerHTML = tags
      .map(function (tag) {
        const active = tag === state.currentTag ? " active" : "";
        return "<button class='chip" + active + "' data-tag='" + tag + "'>" + tag + "</button>";
      })
      .join("");

    if (!state.projectFilterBound) {
      filterWrap.addEventListener("click", function (event) {
        const button = event.target.closest("[data-tag]");
        if (!button) {
          return;
        }
        state.currentTag = button.dataset.tag;
        renderProjectFilters(state.data);
        renderProjectCards(getFilteredProjects());
        startRevealAnimation();
      });
      state.projectFilterBound = true;
    }
  }

  function renderExperience(data) {
    const timeline = document.querySelector("[data-timeline]");
    if (!timeline) {
      return;
    }
    timeline.innerHTML = data.experience
      .map(function (entry) {
        return (
          "<article class='timeline-item reveal'>" +
          "<p class='timeline-period'>" + entry.period + "</p>" +
          "<h3>" + entry.role + "</h3>" +
          "<h4>" + entry.company + "</h4>" +
          "<p>" + entry.description + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderContact(data) {
    const email = document.querySelector("[data-contact-email]");
    const location = document.querySelector("[data-contact-location]");
    const message = document.querySelector("[data-contact-message]");
    const linkedin = document.querySelector("[data-contact-linkedin]");
    const portfolio = document.querySelector("[data-contact-portfolio]");
    const hire = document.querySelector("[data-contact-hire]");
    function normalizeExternalUrl(url) {
      const value = String(url || "").trim();
      if (!value) {
        return "";
      }
      if (value.startsWith("http://") || value.startsWith("https://") || value.startsWith("mailto:")) {
        return value;
      }
      return "https://" + value;
    }
    const socialLinks = Array.isArray(data.socialLinks) ? data.socialLinks : [];
    const linkedinFallback = socialLinks.find(function (item) {
      const label = String((item && item.label) || (item && item.platform) || "").toLowerCase();
      const url = String((item && item.url) || "").toLowerCase();
      return label.includes("linkedin") || url.includes("linkedin.com");
    });
    const portfolioFallback = socialLinks.find(function (item) {
      const label = String((item && item.label) || (item && item.platform) || "").toLowerCase();
      return label.includes("portfolio");
    }) || socialLinks.find(function (item) {
      const url = String((item && item.url) || "").toLowerCase();
      return url.includes("github.com") || url.includes("canva.site");
    });
    const linkedinUrl = normalizeExternalUrl((data.contact && data.contact.linkedin) || (linkedinFallback && linkedinFallback.url)) || "#";
    const portfolioUrl = normalizeExternalUrl((data.contact && data.contact.portfolio) || (portfolioFallback && portfolioFallback.url)) || "#";

    if (email) {
      email.textContent = data.contact.email || "";
      email.href = "mailto:" + (data.contact.email || "");
    }
    if (location) {
      location.textContent = data.contact.location || "";
    }
    if (message) {
      message.textContent = data.contact.message || "";
    }
    if (linkedin) {
      linkedin.href = linkedinUrl;
    }
    if (portfolio) {
      portfolio.href = portfolioUrl;
    }
    if (hire) {
      hire.href = "mailto:" + (data.contact.email || "");
    }

    const availabilityNode = document.querySelector("[data-contact-availability]");
    if (availabilityNode) {
      const availability = data.contact.availability || "";
      if (availability) {
        availabilityNode.textContent = availability;
        availabilityNode.hidden = false;
      } else {
        availabilityNode.hidden = true;
      }
    }

    const whatsappNode = document.querySelector("[data-contact-whatsapp]");
    const whatsapp = String(data.contact.whatsapp || "").replace(/[^\d]/g, "");
    if (whatsappNode && whatsapp) {
      whatsappNode.href = "https://wa.me/" + whatsapp;
      whatsappNode.hidden = false;
    }

    const bookingNode = document.querySelector("[data-contact-booking]");
    if (bookingNode && data.contact.bookingUrl) {
      bookingNode.href = normalizeExternalUrl(data.contact.bookingUrl);
      bookingNode.hidden = false;
    }

    const reviewsNode = document.querySelector("[data-reviews-link]");
    if (reviewsNode && data.contact.reviewsUrl) {
      reviewsNode.innerHTML =
        "<a class='btn btn-secondary' href='" + escapeHtml(normalizeExternalUrl(data.contact.reviewsUrl)) +
        "' target='_blank' rel='noopener'>" + escapeHtml(uiText("reviewsLink")) + "</a>";
      reviewsNode.hidden = false;
    }

    const ratesNode = document.querySelector("[data-contact-rates]");
    if (ratesNode) {
      const rates = data.contact.rates || "";
      if (rates) {
        ratesNode.textContent = rates;
        ratesNode.hidden = false;
      } else {
        ratesNode.hidden = true;
      }
    }
  }

  function renderAchievements(data) {
    const node = document.querySelector("[data-achievements-grid]");
    if (!node) {
      return;
    }
    node.innerHTML = (data.achievements || [])
      .map(function (item) {
        return (
          "<article class='achievement-card reveal'>" +
          "<div class='card-icon-wrap'>" + iconMarkup("trophy") + "</div>" +
          "<h3>" + (item.metric || item.title || "") + "</h3>" +
          "<p>" + (item.description || "") + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderTestimonials(data) {
    const node = document.querySelector("[data-testimonials-grid]");
    if (!node) {
      return;
    }

    function normalizeTestimonial(item) {
      if (typeof item === "string") {
        return { quote: item.trim(), author: "Client", role: "", avatar: "" };
      }

      const quoteRaw = (item && (item.quote || item.content || item.text || item.message || item.feedback)) || "";
      const authorRaw = (item && (item.author || item.name || item.client || item.person)) || "";
      const roleRaw = (item && (item.role || item.company || item.title || item.position)) || "";
      const avatarRaw = (item && (item.avatar || item.icon || item.initials)) || "";
      const countryRaw = (item && (item.country || item.location)) || "";
      const platformRaw = (item && (item.platform || item.source)) || "";
      const ratingRaw = item && (item.rating !== undefined ? item.rating : item.stars);

      const quote = String(quoteRaw).trim();
      const author = String(authorRaw).trim();
      const role = String(roleRaw).trim();
      const avatar = String(avatarRaw).trim();
      const country = String(countryRaw).trim();
      const platform = String(platformRaw).trim();
      const rating = (typeof ratingRaw === "number" && ratingRaw > 0) ? ratingRaw : 0;

      const placeholderValues = new Set([".", "..", "...", "-", "--", "---"]);
      return {
        quote: placeholderValues.has(quote) ? "" : quote,
        author: placeholderValues.has(author) ? "" : author,
        role: placeholderValues.has(role) ? "" : role,
        avatar: placeholderValues.has(avatar) ? "" : avatar,
        country: placeholderValues.has(country) ? "" : country,
        platform: platform,
        rating: rating,
        featured: !!(item && item.featured === true)
      };
    }

    const sanitized = (data.testimonials || [])
      .map(normalizeTestimonial)
      .filter(function (item) {
        return item.quote.length > 3;
      });

    // Show only the hand-picked ones when any are flagged. The rest stay in the JSON so
    // nothing is lost, but a recruiter reads three strong quotes instead of eleven.
    const picked = sanitized.filter(function (item) {
      return item.featured;
    });
    const shortlist = picked.length > 0 ? picked : sanitized;

    // No stand-in quotes when the list is empty: a made-up review would read as a real one.
    if (shortlist.length === 0) {
      const section = node.closest("section");
      if (section) {
        section.hidden = true;
      }
      return;
    }

    node.innerHTML = shortlist
      .map(function (item) {
        const rating = item.rating || 0;
        let ratingMarkup = "";
        if (rating > 0) {
          const full = Math.round(rating);
          const stars = "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, Math.max(0, 5 - full));
          ratingMarkup =
            "<p class='testimonial-rating' aria-label='Rated " + rating + " out of 5'>" +
            "<span class='testimonial-stars' aria-hidden='true'>" + stars + "</span>" +
            "<span class='testimonial-rating-num'>" + rating.toFixed(1) + "</span></p>";
        }
        const metaParts = [];
        if (item.role) {
          metaParts.push(item.role);
        }
        if (item.country) {
          metaParts.push(item.country);
        }
        const metaMarkup = metaParts.length
          ? "<small>" + metaParts.join(" · ") + "</small>"
          : "";
        const badgeLabel = item.platform
          ? item.platform + " review"
          : (rating > 0 ? "Client review" : "");
        const badgeMarkup = badgeLabel
          ? "<span class='testimonial-badge'>" + badgeLabel + "</span>"
          : "";
        return (
          "<article class='testimonial-card reveal'>" +
          "<div class='testimonial-avatar-wrap'><span class='testimonial-avatar'>" + iconMarkup("user") + "</span></div>" +
          ratingMarkup +
          "<p class='testimonial-quote'>“" + (item.quote || "") + "”</p>" +
          "<p class='testimonial-author'><strong>" + (item.author || "") + "</strong>" + metaMarkup + "</p>" +
          badgeMarkup +
          "</article>"
        );
      })
      .join("");
  }

  function renderCertifications(data) {
    const node = document.querySelector("[data-certifications-grid]");
    if (!node) {
      return;
    }
    const certifications = (data.certifications || [])
      .map(function (item) {
        if (typeof item === "string") {
          return {
            title: item.trim(),
            url: ""
          };
        }

        const title = String(
          (item && (item.title || item.tittle || item.name || item.label)) || ""
        ).trim();
        const url = String(
          (item && (item.url || item.link || item.href || item.externalLink)) || ""
        ).trim();

        return { title: title, url: url };
      })
      .filter(function (item) {
        return item.title.length > 0;
      });

    node.innerHTML = certifications
      .map(function (item) {
        const safeTitle = item.title;
        if (item.url) {
          return (
            "<article class='cert-card reveal'>" +
            "<div class='card-icon-wrap'>" + iconMarkup("badge") + "</div>" +
            "<h3><a class='cert-link' href='" + item.url + "' target='_blank' rel='noopener'>" + safeTitle + "</a></h3>" +
            "</article>"
          );
        }

        return (
          "<article class='cert-card reveal'>" +
          "<div class='card-icon-wrap'>" + iconMarkup("badge") + "</div>" +
          "<h3>" + safeTitle + "</h3>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderSocial(data) {
    const socialNode = document.querySelector("[data-social-links]");
    if (!socialNode) {
      return;
    }
    function normalizeSocialUrl(url) {
      const value = String(url || "").trim();
      if (!value) {
        return "#";
      }
      if (value.startsWith("http://") || value.startsWith("https://") || value.startsWith("mailto:")) {
        return value;
      }
      return "https://" + value;
    }
    socialNode.innerHTML = data.socialLinks
      .map(function (item) {
        const iconType = getSocialIconType(item);
        const label = String((item && (item.label || item.platform)) || "").trim() || "Link";
        const href = normalizeSocialUrl(item && item.url);
        return (
          "<a href='" + href + "' target='_blank' rel='noopener' aria-label='" + label + "'>" +
          iconMarkup(iconType) + "<small>" + label + "</small></a>"
        );
      })
      .join("");
  }

  function renderFooter(data) {
    const node = document.querySelector("[data-footer-copy]");
    if (node) {
      node.textContent = "© " + new Date().getFullYear() + " " + (data.site.copyright || data.site.name || "");
    }
  }

  function setupThemeToggle() {
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) {
      return;
    }
    const config = window.PORTFOLIO_CONFIG || {};
    const defaultTheme = config.defaultTheme || "dark";
    function paint() {
      document.documentElement.dataset.theme = state.mode;
      button.textContent = state.mode === "dark" ? "☀" : "☾";
      button.setAttribute("aria-label", uiText(state.mode === "dark" ? "themeToLight" : "themeToDark"));
    }
    try {
      state.mode = localStorage.getItem("portfolioTheme") || defaultTheme;
    } catch (_error) {
      state.mode = defaultTheme;
    }
    paint();
    button.addEventListener("click", function () {
      state.mode = state.mode === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("portfolioTheme", state.mode);
      } catch (_error) {
        // Theme still switches for this visit.
      }
      paint();
    });
  }

  function setupNavToggle() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = document.querySelector("[data-nav-list]");
    const header = document.querySelector(".site-header");
    if (!toggle || !nav) {
      return;
    }

    function closeNav() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeNav();
      }
    });

    document.addEventListener("click", function (event) {
      if (header && !header.contains(event.target)) {
        closeNav();
      }
    });
  }

  function setupSmoothScrolling() {
    document.addEventListener("click", function (event) {
      const link = event.target.closest('a[href^="#"]');
      if (!link) {
        return;
      }
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) {
        return;
      }
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      // preventDefault also cancels the browser moving keyboard focus to the target
      // (it is what makes "Skip to content" work), so do that part ourselves.
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
    });
  }

  function setupFuturisticEffects() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = document.getElementById("particleCanvas");
    const geoRoot = document.querySelector("[data-floating-geo]");
    const pointer = document.getElementById("pointerGlow");
    const fxRoot = document.querySelector("[data-bg-fx]");
    if (!canvas || !fxRoot) {
      return;
    }

    if (geoRoot && geoRoot.children.length === 0) {
      const shapeTypes = ["ring", "cube", "sphere"];
      for (let index = 0; index < 12; index += 1) {
        const shape = document.createElement("span");
        const type = shapeTypes[index % shapeTypes.length];
        shape.className = "floating-shape " + type;
        shape.style.left = (6 + ((index * 9) % 86)) + "%";
        shape.style.top = (8 + ((index * 7) % 80)) + "%";
        shape.style.width = (28 + (index % 5) * 10) + "px";
        shape.style.height = shape.style.width;
        shape.style.animationDelay = (index * 0.55) + "s";
        shape.style.animationDuration = (11 + (index % 4) * 4) + "s";
        geoRoot.appendChild(shape);
      }
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      return;
    }

    const particles = [];
    // Phones get a lighter field; reduced-motion visitors get none (and no animation loop).
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const small = window.matchMedia("(max-width: 768px)").matches;
    const particleCount = prefersReduced ? 0 : (coarse || small ? 18 : 56);
    const trackPointer = Boolean(pointer) && !coarse && !prefersReduced;
    const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
    const pointerPos = { x: mouse.x, y: mouse.y };

    function resizeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * ratio);
      canvas.height = Math.floor(window.innerHeight * ratio);
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function seedParticles() {
      particles.length = 0;
      for (let index = 0; index < particleCount; index += 1) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
          size: 0.8 + Math.random() * 1.8,
          alpha: 0.2 + Math.random() * 0.7
        });
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let index = 0; index < particles.length; index += 1) {
        const p = particles[index];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -5) p.x = window.innerWidth + 5;
        if (p.x > window.innerWidth + 5) p.x = -5;
        if (p.y < -5) p.y = window.innerHeight + 5;
        if (p.y > window.innerHeight + 5) p.y = -5;

        ctx.beginPath();
        ctx.fillStyle = "rgba(0, 229, 255, " + p.alpha + ")";
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (trackPointer) {
        pointerPos.x += (mouse.x - pointerPos.x) * 0.15;
        pointerPos.y += (mouse.y - pointerPos.y) * 0.15;
        pointer.style.transform = "translate(" + pointerPos.x + "px, " + pointerPos.y + "px)";
      }

      requestAnimationFrame(animateParticles);
    }

    function handleMouseMove(event) {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      const xShift = ((event.clientX / window.innerWidth) - 0.5) * 16;
      const yShift = ((event.clientY / window.innerHeight) - 0.5) * 16;
      fxRoot.style.setProperty("--mx", xShift.toFixed(2) + "px");
      fxRoot.style.setProperty("--my", yShift.toFixed(2) + "px");
    }

    resizeCanvas();
    seedParticles();
    if (particleCount === 0 && !trackPointer) {
      return;
    }
    animateParticles();

    // Mobile browsers fire resize when the address bar shows or hides; only a width
    // change needs a new particle field.
    let lastWidth = window.innerWidth;
    window.addEventListener("resize", function () {
      resizeCanvas();
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        seedParticles();
      }
    });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
  }

  function startRevealAnimation() {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    document.querySelectorAll(".reveal").forEach(function (node) {
      observer.observe(node);
    });
  }

  function renderAll(data) {
    state.data = data;
    setSEO(data);
    renderNavigation(data);
    renderCustomSections(data);
    toggleSectionVisibility(data);
    renderHero(data);
    renderAbout(data);
    setupAboutRotatingTitle(data);
    renderServices(data);
    setupBriefForm(data);
    renderFeaturedProjects(data);
    renderProjectFilters(data);
    renderProjectCards(getFilteredProjects());
    renderSkills(data);
    renderExperience(data);
    renderAchievements(data);
    renderTestimonials(data);
    renderCertifications(data);
    renderContact(data);
    renderSocial(data);
    renderFooter(data);
    startRevealAnimation();
    scrollToRequestedSection();
  }

  // Links such as index.html#contact arrive before data-driven sections have rendered, so
  // the browser's own jump lands too high (or at the top). Re-apply it once layout settles.
  // Instant, not smooth: the stylesheet's scroll-behavior would otherwise animate a
  // multi-thousand-pixel jump that can stall. Re-applied after load, when images and
  // fonts have settled the layout.
  function scrollToRequestedSection() {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (!target) {
      return;
    }
    function jump() {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    }
    jump();
    if (document.readyState !== "complete") {
      window.addEventListener("load", jump, { once: true });
    }
  }

  // setupBriefForm only runs once the data file has loaded (about a second on a cold visit).
  // A submit before that would fall back to the browser's default GET and put the visitor's
  // name, email and message in the page URL — so the native submit is always blocked.
  function blockNativeBriefSubmit() {
    const form = document.querySelector("[data-brief-form]");
    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
      });
    }
  }

  async function init() {
    blockNativeBriefSubmit();
    try {
      applyDesignTokens();
      setupThemeToggle();
      setupNavToggle();
      setupSmoothScrolling();
      setupVideoModal();
      setupFuturisticEffects();
      const data = await window.PortfolioStore.loadPortfolioData();
      renderAll(data);
    } catch (error) {
      const root = document.querySelector("[data-root]");
      // Static pages keep their HTML content if the data file fails to load.
      if (root && !document.body.dataset.page) {
        root.innerHTML = "<p class='error'>Unable to load content. Check data/projects.json.</p>";
      }
      console.error(error);
    }
  }

  init();
})();