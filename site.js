const topnav = document.querySelector('.topnav');
const topnavMenu = document.querySelector('.topnav-menu');

if (topnavMenu) {
  const topnavSummary = topnavMenu.querySelector('summary');
  const topnavLinks = topnavMenu.querySelector('.topnav-links');
  let topnavCloseTimer;

  if (topnavSummary && topnavLinks) {
    const beginTopnavClose = () => {
      if (topnavMenu.open) {
        topnavMenu.classList.add('is-closing');
      }
    };

    topnavSummary.addEventListener('click', (event) => {
      if (topnavMenu.open) {
        event.preventDefault();
        clearTimeout(topnavCloseTimer);
        beginTopnavClose();
      }
    });

    topnavMenu.addEventListener('animationend', (event) => {
      if (event.target === topnavLinks && event.animationName === 'dropdown-exit') {
        topnavMenu.open = false;
        topnavMenu.classList.remove('is-closing');
      }
    });

    topnavMenu.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') {
        clearTimeout(topnavCloseTimer);
        topnavMenu.classList.remove('is-closing');
      }
    });

    topnavMenu.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse' && topnavMenu.open) {
        topnavCloseTimer = setTimeout(() => {
          if (!topnavMenu.matches(':hover') && !topnavMenu.querySelector(':focus-visible')) {
            beginTopnavClose();
          }
        }, 200);
      }
    });
  }
}

const sectionLinks = [...document.querySelectorAll('.topnav-links a')].flatMap((link) => {
  const url = new URL(link.href, window.location.href);
  const target = url.pathname === window.location.pathname && url.hash
    ? document.getElementById(decodeURIComponent(url.hash.slice(1)))
    : null;
  return target ? [{ link, target }] : [];
});

if (topnav && sectionLinks.length) {
  let scrollFrame = 0;

  const updateCurrentSection = () => {
    scrollFrame = 0;
    const activeLine = topnav.getBoundingClientRect().bottom + 24;
    let current = sectionLinks[0];

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      current = sectionLinks[sectionLinks.length - 1];
    } else {
      for (const section of sectionLinks) {
        if (section.target.getBoundingClientRect().top <= activeLine) {
          current = section;
        } else {
          break;
        }
      }
    }

    for (const { link } of sectionLinks) {
      const isCurrent = link === current.link;
      link.classList.toggle('active', isCurrent);
      if (isCurrent) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const scheduleSectionUpdate = () => {
    if (!scrollFrame) {
      scrollFrame = window.requestAnimationFrame(updateCurrentSection);
    }
  };

  window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
  window.addEventListener('resize', scheduleSectionUpdate);
  window.addEventListener('hashchange', scheduleSectionUpdate);
  updateCurrentSection();
}

const album = document.querySelector('.secret-album');
const tracklist = document.querySelector('.track-whispers');
const tracklistToggle = document.querySelector('.tracklist-toggle');

if (album && tracklist && tracklistToggle) {
  tracklistToggle.addEventListener('click', () => {
    const isExpanded = tracklistToggle.getAttribute('aria-expanded') === 'true';
    tracklistToggle.setAttribute('aria-expanded', String(!isExpanded));
    tracklistToggle.textContent = isExpanded ? 'Odhalit tracklist' : 'Skrýt tracklist';
    tracklist.setAttribute('aria-hidden', String(isExpanded));
    album.classList.toggle('is-tracks-revealed', !isExpanded);
  });
}

if (album) {
  const coverImage = album.querySelector('.secret-cover img');

  const setAlbumPointerPosition = (event) => {
    if (event.pointerType === 'touch') return;

    const bounds = album.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const pointerX = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const pointerY = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));

    album.style.setProperty('--album-pointer-x', `${pointerX * 100}%`);
    album.style.setProperty('--album-pointer-y', `${pointerY * 100}%`);

    if (coverImage) {
      const coverBounds = coverImage.getBoundingClientRect();
      if (coverBounds.width && coverBounds.height) {
        const coverX = Math.min(1, Math.max(0, (event.clientX - coverBounds.left) / coverBounds.width));
        const coverY = Math.min(1, Math.max(0, (event.clientY - coverBounds.top) / coverBounds.height));
        album.style.setProperty('--album-tilt-x', `${(0.5 - coverY) * 12}deg`);
        album.style.setProperty('--album-tilt-y', `${(coverX - 0.5) * 12}deg`);
      }
    }

    if (!album.classList.contains('is-illuminated')) {
      album.classList.add('is-illuminated');
    }
  };

  album.addEventListener('pointermove', setAlbumPointerPosition);
  album.addEventListener('pointerleave', () => {
    album.style.setProperty('--album-pointer-x', '50%');
    album.style.setProperty('--album-pointer-y', '50%');
    album.style.setProperty('--album-tilt-x', '0deg');
    album.style.setProperty('--album-tilt-y', '0deg');
    album.classList.remove('is-illuminated');
  });
}
