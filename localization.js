(() => {
  const locales = {
    en: {
      meta: {
        title: "Roman Groiss – Game Developer Portfolio",
        description:
          "Personal portfolio of Roman Groiss, a game developer from Austria. Selected games, student projects and development work.",
      },
      application: {
        title: "Roman Groiss – Digital Arts Portfolio",
        description: "Digital Arts application portfolio for FH Upper Austria in Hagenberg.",
        siteName: "ColdWetGames",
        siteLabel: "ColdWetGames homepage",
        heading: "Digital Arts Portfolio",
        intro: "Application preview for FH Upper Austria in Hagenberg",
        art3d: "3D Art",
        art2d: "2D Art",
        gamesIntro: "Case studies with my contributions, production work and gameplay excerpts.",
        art3dIntro: "Modeling, props and environments.",
        art2dIntro: "Character design, anatomy studies and digital drawing.",
        selectionStatus: "Work samples are being selected.",
      },
      accessibility: {
        skipToWork: "Skip to selected work",
      },
      brand: {
        headerName: "Roman Groiss",
        byline: "Game developer in Austria",
        homeLabel: "Roman Groiss portfolio home",
      },
      navigation: {
        label: "Primary navigation",
        work: "Games",
        about: "About",
        contact: "Contact",
      },
      motion: {
        label: "Motion",
        on: "On",
        off: "Off",
        hint: "Toggle animations. Reduced-motion preferences are always respected.",
      },
      film: {
        preview: "Preview",
        pause: "Pause",
        unavailable: "The raid clip couldn’t play.",
        description: "Three cats chase a red laser through a pizzeria, pouncing on furniture as plates fly.",
      },
      hero: {
        eyebrow: "Game developer / Austria",
        titleMain: "Roman",
        titleAccent: "Groiss",
        intro: "My personal portfolio of games and interactive projects I've worked on.",
        statusLabel: "Work in progress",
        status: "This website and its project archive are still being built.",
        markCaption: "Personal portfolio / {year}",
        featured: "Featured project",
        explore: "Explore my projects",
        projectAction: "View project",
        projectAriaLabel: "View the Cat Mafia [Working Title] portfolio entry",
        scroll: "Scroll to explore",
        drag: "Drag to rotate",
      },
      work: {
        rotation: "Automatically cycle through games",
        eyebrow: "Selected work",
        title: "Selected projects, newest first.",
        intro: "My game-development work, from student projects to independent games.",
      },
      projects: {
        labels: {
          separator: "-",
          state: "Status",
          destination: "Project reference",
          role: "My role",
          technology: "Technology",
          context: "Context",
        },
        catMafia: {
          number: "01",
          title: "Cat Mafia",
          qualifier: "[Working Title]",
          state: "In development",
          technology: "Godot",
          hook: "Guide a horde of cats with a laser pointer. Smash for cash.",
          description:
            "Giuseppe missed another payment. Guide a crew of cats through his pizzeria with a laser pointer. Every smashed plate or table earns Credits for new recruits and upgrades back at the lair.",
          portraitCaption: "Nacho",
          portraitAlt: "Nacho, an orange tabby with green eyes, sitting on his perch in the lair.",
          raidCaption: "Pizzeria raid",
          raidAlt: "Three cats around a pizzeria table as a red laser points at a plate and debris flies.",
        },
        yourSuffering: {
          number: "02",
          capsuleTitle: "YSIITU",
          mediaState: "Released",
          kicker: "Independent project / Unity",
          title: "Your Suffering Is Important to Us",
          description:
            "Manage imployees, process petty sinners and automate absurd punishments in a bureaucratic version of Hell.",
          state: "Released 9 November 2026",
          context: "Independent project",
          technology: "Unity",
          action: "Steam page",
          steamState: "Released 9 November 2026",
          destination: "Steam",
          steamAction: "Steam page",
          steamAriaLabel:
            "Your Suffering Is Important to Us project reference on Steam",
          steamArtAlt:
            "Your Suffering Is Important to Us official Steam artwork",
          artAlt:
            "Your Suffering Is Important to Us official game artwork",
        },
        heavyWake: {
          number: "03",
          kicker: "Independent project / 2026",
          title: "Heavy Wake",
          description:
            "A dark-fantasy deckbuilding RPG I worked on, set on a cursed island and designed around a 30\u201360 minute playthrough.",
          state: "Released 6 July 2026",
          destination: "Steam",
          action: "Steam page",
          ariaLabel: "Heavy Wake project reference on Steam",
          artAlt: "Heavy Wake official game artwork",
        },
        lecture: {
          number: "04",
          title: "I Got Reincarnated as Superman and Now I Have to Defend My Professor from an Alien Invasion",
          capsuleTitle: "IGRASANIHTDMPFAAI",
          caption: "I Got Reincarnated as Superman…",
          description:
            "Watch the lecture slides to earn points. Look away to zap aliens with your laser eyes before they reach your professor. Then the slides start flying.",
          technology: "Unity",
          controls: "Tobii eye tracking",
          artAlt: "Two green aliens flank the professor beneath a projected maths slide. The attention counter reads 68, and distracting videos play among the lecture hall seats.",
        },
        uberDose: {
          number: "05",
          kicker: "Student project",
          title: "UBER//DOSE",
          description:
            "An earlier student project on which I was the main developer.",
          state: "Released",
          destination: "itch.io",
          role: "Main developer",
          context: "Student project",
          action: "itch.io page",
          ariaLabel: "UBER//DOSE project reference on itch.io",
          artAlt: "UBER//DOSE official game artwork",
        },
      },
      about: {
        eyebrow: "About",
        title: "Roman Groiss",
        intro: "I like making games.",
        contactAction: "Get in touch",
        portraitAlt: "Portrait of Roman Groiss smiling against a grey background",
      },
      footer: {
        copyright: "\u00A9 {year} Roman Groiss",
        email: "contact@coldwetgames.com",
        backToTop: "Back to top",
      },
    },
  };

  const requestedLocale = document.documentElement.lang;
  const locale = locales[requestedLocale] ? requestedLocale : "en";
  const messages = locales[locale];

  const messageFor = (path) =>
    path.split(".").reduce((value, key) => value?.[key], messages) ?? "";

  const format = (message) =>
    String(message).replaceAll("{year}", String(new Date().getFullYear()));

  document.documentElement.lang = locale;
  document.title = format(messageFor("meta.title"));

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute("content", format(messageFor("meta.description")));
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = format(messageFor(element.dataset.i18n));
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(",").forEach((definition) => {
      const separator = definition.indexOf(":");
      const attribute = definition.slice(0, separator).trim();
      const key = definition.slice(separator + 1).trim();

      if (attribute && key) {
        element.setAttribute(attribute, format(messageFor(key)));
      }
    });
  });
})();
