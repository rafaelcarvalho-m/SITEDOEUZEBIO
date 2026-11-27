/*
  RECURSOS COMPARTILHADOS POR TODAS AS PÁGINAS

  Este arquivo controla comportamentos comuns: animações acessíveis, menu
  responsivo, VLibras, ampliação de imagens e botões de retorno ao topo.
  Para atualizar o conteúdo mostrado, prefira os cadastros em dados/ e o HTML
  da página correspondente. Evite alterar estas rotinas sem validar o site.
*/

/*
  PREPARA UMA PÁGINA DE RESERVA PARA FALHAS DE CONEXÃO.

  O service worker só funciona em HTTPS (ou em localhost) e precisa ser
  instalado enquanto a pessoa ainda está com internet. A URL do arquivo comum
  também indica a raiz do site, inclusive nas páginas que ficam em subpastas.
*/
(() => {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) return;

  const commonScript = [...document.scripts].find((script) => {
    if (!script.src) return false;
    return new URL(script.src).pathname.endsWith("/comum.js");
  });

  if (!commonScript) return;

  const workerUrl = new URL("service-worker.js", commonScript.src);
  navigator.serviceWorker.register(workerUrl).catch((error) => {
    console.warn("Não foi possível ativar a página de acesso sem conexão.", error);
  });
})();

/* Atualiza automaticamente o ano de copyright marcado nos rodapés. */
(() => {
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = currentYear;
  });
})();

(() => {
  // O bloqueio de cópia foi solicitado para este site; preserve-o ao editar.
  // Exceção temporária pedida para a página de Premiações.
  if (!document.body.classList.contains("awards-page")) {
    const preventTextCopy = (event) => event.preventDefault();

    document.addEventListener("copy", preventTextCopy, true);
    document.addEventListener("cut", preventTextCopy, true);
    document.addEventListener("selectstart", preventTextCopy, true);
    document.addEventListener(
      "keydown",
      (event) => {
        const key = event.key.toLowerCase();
        const isCopyShortcut =
          (event.ctrlKey || event.metaKey) && ["c", "x", "insert"].includes(key);

        if (isCopyShortcut) event.preventDefault();
      },
      true,
    );
  }

  // Reúne animações, menu móvel e efeitos de ponteiro usados por páginas diferentes.
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;
  const revealElements = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleElements = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target);

        visibleElements.forEach((element) => observer.unobserve(element));

        if (visibleElements.length) {
          window.requestAnimationFrame(() => {
            visibleElements.forEach((element) =>
              element.classList.add("is-visible"),
            );
          });
        }
      },
      { threshold: 0.12 },
    );

    revealElements.forEach((element) => observer.observe(element));
  }

  const nav = document.querySelector(".topbar");
  const links = nav?.querySelector(".nav-links");

  if (nav && links) {
    const toggle = document.createElement("button");

    if (!links.id) links.id = "primary-navigation";

    toggle.className = "nav-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Abrir menu");
    toggle.setAttribute("aria-controls", links.id);
    toggle.setAttribute("aria-expanded", "false");
    const updateToggleIcon = (isOpen) => {
      toggle.innerHTML = `<span class="nav-toggle-icon${isOpen ? " is-close" : ""}" aria-hidden="true"></span>`;
    };

    updateToggleIcon(false);
    links.before(toggle);

    const setMenuState = (isOpen) => {
      links.classList.toggle("nav-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
      updateToggleIcon(isOpen);
    };

    toggle.addEventListener("click", () => {
      const willOpen = !links.classList.contains("nav-open");
      setMenuState(willOpen);

      if (willOpen) links.querySelector("a")?.focus();
    });

    document.addEventListener("click", (event) => {
      if (
        !links.classList.contains("nav-open") ||
        toggle.contains(event.target) ||
        links.contains(event.target)
      ) {
        return;
      }

      setMenuState(false);
    });

    links.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenuState(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && links.classList.contains("nav-open")) {
        setMenuState(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1200) setMenuState(false);
    });
  }

  const pointerGlow = (selector) => {
    const element = document.querySelector(selector);

    if (!element || reduceMotion || !finePointer) return;

    let pointerFrame = 0;
    let latestPointerEvent;

    element.addEventListener("pointermove", (event) => {
      latestPointerEvent = event;

      if (pointerFrame) return;

      pointerFrame = window.requestAnimationFrame(() => {
        const bounds = element.getBoundingClientRect();

        element.style.setProperty(
          "--pointer-x",
          `${((latestPointerEvent.clientX - bounds.left) / bounds.width) * 100}%`,
        );
        element.style.setProperty(
          "--pointer-y",
          `${((latestPointerEvent.clientY - bounds.top) / bounds.height) * 100}%`,
        );
        pointerFrame = 0;
      });
    });
  };

  const tiltCards = (selector) => {
    if (reduceMotion || !finePointer) return;

    document.querySelectorAll(selector).forEach((card) => {
      let tiltFrame = 0;
      let latestPointerEvent;

      card.addEventListener("pointermove", (event) => {
        latestPointerEvent = event;

        if (tiltFrame) return;

        tiltFrame = window.requestAnimationFrame(() => {
          const bounds = card.getBoundingClientRect();
          const x =
            (latestPointerEvent.clientX - bounds.left) / bounds.width - 0.5;
          const y =
            (latestPointerEvent.clientY - bounds.top) / bounds.height - 0.5;

          card.style.setProperty("--tilt-x", `${x * 5}deg`);
          card.style.setProperty("--tilt-y", `${y * -5}deg`);
          tiltFrame = 0;
        });
      });

      card.addEventListener("pointerleave", () => {
        if (tiltFrame) {
          window.cancelAnimationFrame(tiltFrame);
          tiltFrame = 0;
        }

        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  };

  window.SiteUI = Object.freeze({ pointerGlow, tiltCards });
})();

(() => {
  // Carrega o VLibras de forma tardia.
  const vlibrasScript = document.querySelector("script[data-vlibras-widget]");

  if (!vlibrasScript) {
    const script = document.createElement("script");
    script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    script.async = true;
    script.dataset.vlibrasWidget = "true";
    script.addEventListener("load", () => {
      if (window.VLibras?.Widget && !document.querySelector("[vw]")) {
        new window.VLibras.Widget("https://vlibras.gov.br/app");
      }
    });
    document.head.append(script);
  }
})();

document.querySelectorAll(".button").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.add("is-pressed");
    window.setTimeout(() => button.classList.remove("is-pressed"), 180);
  });
});

(() => {
  // Cria uma única caixa de ampliação para todas as imagens marcadas com data-lightbox.
  const galleryLinks = [...document.querySelectorAll("[data-lightbox]")];

  if (!galleryLinks.length) return;

  const dialog = document.createElement("dialog");
  dialog.className = "site-lightbox";
  dialog.setAttribute("aria-labelledby", "site-lightbox-caption");
  dialog.innerHTML = `
    <div class="site-lightbox-shell">
      <button class="site-lightbox-close" type="button" aria-label="Fechar imagem ampliada">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
      <div class="site-lightbox-zoom-controls" role="group" aria-label="Controles de zoom">
        <button class="site-lightbox-zoom-out" type="button" aria-label="Diminuir zoom" title="Diminuir zoom">
          <i class="fa-solid fa-minus" aria-hidden="true"></i>
        </button>
        <label class="sr-only" for="site-lightbox-zoom-select">Nível de zoom</label>
        <select class="site-lightbox-zoom-select" id="site-lightbox-zoom-select" aria-label="Nível de zoom">
          <option value="1">100%</option>
          <option value="1.25">125%</option>
          <option value="1.5">150%</option>
          <option value="1.75">175%</option>
          <option value="2">200%</option>
          <option value="2.25">225%</option>
          <option value="2.5">250%</option>
          <option value="2.75">275%</option>
          <option value="3">300%</option>
        </select>
        <button class="site-lightbox-zoom-in" type="button" aria-label="Aumentar zoom" title="Aumentar zoom">
          <i class="fa-solid fa-plus" aria-hidden="true"></i>
        </button>
        <button class="site-lightbox-zoom-reset" type="button" aria-label="Redefinir zoom" title="Redefinir zoom">
          <i class="fa-solid fa-arrow-rotate-left" aria-hidden="true"></i>
        </button>
      </div>
      <figure class="site-lightbox-figure">
        <div class="site-lightbox-viewport">
          <img class="site-lightbox-image" alt="" />
        </div>
        <figcaption id="site-lightbox-caption">
          <span class="site-lightbox-caption"></span>
          <span class="site-lightbox-count" aria-live="polite"></span>
        </figcaption>
      </figure>
      <button class="site-lightbox-previous" type="button" aria-label="Imagem anterior">
        <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
      </button>
      <button class="site-lightbox-next" type="button" aria-label="Próxima imagem">
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </button>
    </div>
  `;
  document.body.append(dialog);

  if (typeof dialog.showModal !== "function") return;

  const lightboxImage = dialog.querySelector(".site-lightbox-image");
  const lightboxViewport = dialog.querySelector(".site-lightbox-viewport");
  const lightboxCaption = dialog.querySelector(".site-lightbox-caption");
  const lightboxCount = dialog.querySelector(".site-lightbox-count");
  const closeButton = dialog.querySelector(".site-lightbox-close");
  const previousButton = dialog.querySelector(".site-lightbox-previous");
  const nextButton = dialog.querySelector(".site-lightbox-next");
  const zoomOutButton = dialog.querySelector(".site-lightbox-zoom-out");
  const zoomInButton = dialog.querySelector(".site-lightbox-zoom-in");
  const zoomResetButton = dialog.querySelector(".site-lightbox-zoom-reset");
  const zoomSelect = dialog.querySelector(".site-lightbox-zoom-select");
  const useNativeResolutionFit = document.body.classList.contains("awards-page");
  if (useNativeResolutionFit) {
    zoomSelect.options[0].textContent = "Ajustar";
    zoomSelect.title = "Os níveis de ampliação respeitam a resolução do arquivo original.";
  }
  let currentIndex = 0;
  let currentZoom = 1;
  let imageBaseScale = 1;
  let maximumZoom = 3;
  let returnFocus = null;

  const updateZoom = () => {
    if (useNativeResolutionFit) {
      const zoomOptions = [...zoomSelect.options];
      const allowedZooms = zoomOptions
        .map((option) => Number(option.value))
        .filter((zoom) => zoom <= maximumZoom);
      maximumZoom = allowedZooms.at(-1) || 1;
      zoomOptions.forEach((option) => {
        option.disabled = Number(option.value) > maximumZoom;
      });
      currentZoom = Math.min(currentZoom, maximumZoom);
    }
    const isZoomed = currentZoom > 1;
    if (useNativeResolutionFit) {
      if (lightboxImage.naturalWidth && lightboxImage.naturalHeight) {
        lightboxImage.style.width = `${lightboxImage.naturalWidth * imageBaseScale * currentZoom}px`;
        lightboxImage.style.height = `${lightboxImage.naturalHeight * imageBaseScale * currentZoom}px`;
        lightboxImage.style.maxWidth = "none";
        lightboxImage.style.maxHeight = "none";
      }
    } else {
      lightboxImage.style.width = `${currentZoom * 100}%`;
      lightboxImage.style.maxHeight = isZoomed ? "none" : "";
    }
    lightboxImage.classList.toggle("is-zoomed", isZoomed);
    zoomSelect.value = String(currentZoom);
    zoomOutButton.disabled = currentZoom <= 1;
    zoomInButton.disabled = currentZoom >= maximumZoom;
    if (useNativeResolutionFit && zoomInButton.disabled) {
      zoomInButton.title = "Limite de ampliação da resolução original";
    } else {
      zoomInButton.title = "Aumentar zoom";
    }
    zoomResetButton.disabled = currentZoom === 1;

    if (isZoomed) {
      requestAnimationFrame(() => {
        lightboxViewport.scrollLeft =
          (lightboxViewport.scrollWidth - lightboxViewport.clientWidth) / 2;
        lightboxViewport.scrollTop =
          (lightboxViewport.scrollHeight - lightboxViewport.clientHeight) / 2;
      });
    } else {
      lightboxViewport.scrollLeft = 0;
      lightboxViewport.scrollTop = 0;
    }
  };

  let activeGalleryLinks = galleryLinks;

  const updateNavigation = () => {
    const hasMultipleImages = activeGalleryLinks.length > 1;
    previousButton.hidden = !hasMultipleImages;
    nextButton.hidden = !hasMultipleImages;
    lightboxCount.hidden = !hasMultipleImages;
  };

  const showItem = (index) => {
    currentIndex = (index + activeGalleryLinks.length) % activeGalleryLinks.length;
    currentZoom = 1;
    imageBaseScale = 1;
    maximumZoom = 3;
    updateZoom();
    const link = activeGalleryLinks[currentIndex];
    const sourceImage = link.querySelector("img");

    lightboxImage.onload = useNativeResolutionFit ? () => {
      const availableWidth = lightboxViewport.clientWidth || dialog.clientWidth;
      const computedMaxHeight = Number.parseFloat(
        window.getComputedStyle(lightboxViewport).maxHeight,
      );
      const availableHeight = computedMaxHeight || Math.max(240, window.innerHeight - 210);
      imageBaseScale = Math.max(0.01, Math.min(
        1,
        availableWidth / lightboxImage.naturalWidth,
        availableHeight / lightboxImage.naturalHeight,
      ));
      maximumZoom = Math.min(3, 1 / imageBaseScale);
      updateZoom();
    } : null;
    lightboxImage.src = link.getAttribute("href");
    lightboxImage.alt = sourceImage?.alt || "Fotografia ampliada";
    lightboxCaption.textContent =
      link.dataset.lightboxCaption || sourceImage?.alt || "Fotografia";
    lightboxCount.textContent = `${currentIndex + 1} / ${activeGalleryLinks.length}`;
  };

  const openLightbox = (index, link) => {
    const group = link.dataset.lightboxGroup;
    activeGalleryLinks = galleryLinks.filter((candidate) => {
      const sameGroup = group
        ? candidate.dataset.lightboxGroup === group
        : !candidate.dataset.lightboxGroup;
      return sameGroup && candidate.dataset.lightboxDisabled !== "true";
    });
    const groupIndex = activeGalleryLinks.indexOf(link);
    updateNavigation();
    returnFocus = link;
    showItem(groupIndex >= 0 ? groupIndex : index);
    dialog.showModal();
    document.body.classList.add("site-lightbox-open");
    closeButton.focus();
  };

  galleryLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openLightbox(index, link);
    });
  });

  updateNavigation();

  closeButton.addEventListener("click", () => dialog.close());
  previousButton.addEventListener("click", () => showItem(currentIndex - 1));
  nextButton.addEventListener("click", () => showItem(currentIndex + 1));
  zoomOutButton.addEventListener("click", () => {
    if (useNativeResolutionFit) {
      const allowedZooms = [...zoomSelect.options]
        .filter((option) => !option.disabled)
        .map((option) => Number(option.value));
      currentZoom = allowedZooms.filter((zoom) => zoom < currentZoom).at(-1) || 1;
    } else {
      currentZoom = Math.max(1, currentZoom - 0.25);
    }
    updateZoom();
  });
  zoomInButton.addEventListener("click", () => {
    if (useNativeResolutionFit) {
      const allowedZooms = [...zoomSelect.options]
        .filter((option) => !option.disabled)
        .map((option) => Number(option.value));
      currentZoom = allowedZooms.find((zoom) => zoom > currentZoom) || currentZoom;
    } else {
      currentZoom = Math.min(3, currentZoom + 0.25);
    }
    updateZoom();
  });
  zoomSelect.addEventListener("change", () => {
    currentZoom = Number(zoomSelect.value);
    updateZoom();
  });
  zoomResetButton.addEventListener("click", () => {
    currentZoom = 1;
    updateZoom();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && activeGalleryLinks.length > 1) {
      event.preventDefault();
      showItem(currentIndex - 1);
    }

    if (event.key === "ArrowRight" && activeGalleryLinks.length > 1) {
      event.preventDefault();
      showItem(currentIndex + 1);
    }
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("site-lightbox-open");
    returnFocus?.focus();
  });
})();

(() => {
  // O botão flutuante some quando o rodapé já está visível.
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const button = document.createElement("button");
  button.className = "back-to-top floating-back-to-top";
  button.type = "button";
  button.setAttribute("aria-label", "Voltar ao topo");
  button.title = "Voltar ao topo";
  button.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
  document.body.append(button);

  const updateVisibility = () => {
    const footer = document.querySelector("footer");
    const footerBounds = footer?.getBoundingClientRect();
    const footerIsVisible =
      footerBounds &&
      footerBounds.top < window.innerHeight &&
      footerBounds.bottom > 0;

    button.classList.toggle(
      "is-visible",
      window.scrollY > 420 && !footerIsVisible,
    );
  };

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  });

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();
})();
