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
        art3dContext: "Blender · First semester, MTD",
        photography: {
          nav: "Photography",
          title: "I also took one good photo.",
          alt: "Sunlight catches water droplets suspended above a fountain against a blurred green background.",
        },
        vvvv: {
          title: "vvvv",
          heading: "vvvv (course in progress)",
          tidal: "Sound-Reactive Ring",
          tidalMedium: "3D scene",
          tidalLabel: "Sound-Reactive Ring, spheres rising and falling to music",
          grid: "Grid Pattern",
          gridMedium: "Mouse interaction",
          gridLabel: "Grid Pattern, a field of stars changing colour and shape around the pointer",
        },
        renders: {
          cozyPlace: "Cozy Place",
          cozyCredit: "I built the courtyard around my fountain, columns, couch and brazier.",
          daylight: "Daylight",
          night: "Night",
          props: "Courtyard props",
          column: "Ionic Column",
          fountain: "Fountain",
          couch: "Couch",
          brazier: "Brazier",
          robot: "Toy Robot",
          table: "Glass Table",
          dayAlt: "Daylight falls between marble columns onto a courtyard fountain, with green hills and mountains in the distance.",
          nightAlt: "The same courtyard at night, with cool light on the columns and an orange glow from the brazier.",
          columnAlt: "A single pale marble column, seen from its square plinth to its Ionic capital.",
          capitalAlt: "Close view of the spiral volutes and carved ornament above the fluted column shaft.",
          fountainAlt: "A tiered stone fountain with scalloped bowls inside a circular basin.",
          couchAlt: "A low wooden couch with teal upholstery and three pillows in mint, ochre and rust.",
          brazierAlt: "A dark metal fire bowl on splayed legs joined by a circular brace.",
          robotAlt: "Full view of a weathered metal toy robot with round eyes, antennae and jointed limbs.",
          robotDetailAlt: "A low angle on the robot’s boxy metal chest, scratched panels and shoulder joints.",
          tableAlt: "Two glass surfaces at staggered heights sit in a black metal frame above a dark lower shelf.",
          tableDetailAlt: "A view down through the glass tops, with reflected trees and the metal frames visible beneath.",
          close: "Close image",
          previous: "Previous image",
          next: "Next image",
        },
        workNames: {
          arrival: "Fyodor Arrives at the Island",
          fyodorPoses: "Fyodor – Full-body Poses",
          fyodorExpressions: "Fyodor – Expressions",
          teal: "Teal",
          yellowBack: "Back",
          blueStanding: "Blue",
          redSeated: "Quick 2",
          chair: "Chair",
          gesture: "Quick",
          proportions: "Male Proportions",
          colourAnatomy: "Male Figure Anatomy",
          backContour: "Back Anatomy Sketch",
          backInShadow: "Female Back Figure",
          twistingBack: "Male Back Figure",
          torsoPlanes: "JoshBlack Male Torso Sketch",
          shadedTorso: "Male Torso Figure",
          leaningFigure: "Lean Back",
          foreshortening: "Tinted Paper Foreshortening",
          charcoalFigure: "Charcoal Figure",
          stillLife: "Still Life",
          crazedCyclops: "Crazed Cyclops",
          sinisterSage: "Sinister Sage",
          swampSiren: "Swamp Siren",
        },
        drawings: {
          title: "Drawings",
          figures: "Figure studies",
          dark: "Colour on dark",
          light: "Line on light",
          torsos: "Torso studies",
          toned: "Toned paper",
          studio: "Studio drawings",
          creatures: "Creature sketches",
          poison: "Poison Man",
          tealAlt: "A seated figure drawn in turquoise lines on black, one leg folded to the side.",
          yellowBackAlt: "Yellow lines trace a bent figure seen from behind.",
          blueStandingAlt: "A standing figure in profile, outlined in blue on black.",
          redSeatedAlt: "Red contour lines follow a seated figure against deep violet.",
          chairAlt: "A figure outlined in yellow sits on a stool with one leg bent.",
          gestureAlt: "A spare reddish outline of a standing figure with one arm raised.",
          proportionsAlt: "A full-length figure built from simple shapes and fine lines on a pale ground.",
          colourAnatomyAlt: "A figure with one arm raised, its muscle groups marked in red, purple and blue.",
          backContourAlt: "Black contour lines map the shoulder blades and spine of a twisting back.",
          backInShadowAlt: "A back and hips in strong blocks of light and dark.",
          twistingBackAlt: "A twisting back picked out in broad strokes of shadow.",
          torsoPlanesAlt: "Angular patches of shadow define the rib cage and abdomen.",
          shadedTorsoAlt: "A front-facing torso modelled in soft greys and deep shadows.",
          leaningFigureAlt: "A standing figure leans back with a hand on one hip, drawn on a warm, textured ground.",
          foreshorteningAlt: "A figure perched on a block, with one leg extending sideways.",
          charcoalFigureAlt: "A charcoal figure leaning back with both arms extended.",
          stillLifeAlt: "A drawing of a seated wooden mannequin on a box, with small objects nearby.",
          crazedCyclopsAlt: "Crazed Cyclops, a crouching creature with long fingers and a single eye.",
          sinisterSageAlt: "Sinister Sage, a horned, robed figure with long, spindly arms.",
          swampSirenAlt: "Swamp Siren, a creature with a human face, jointed legs and a curled scorpion tail.",
          poisonManAlt: "A violet figure with bright red horns beside a loosely drawn red skull on yellow.",
        },
        wake: {
          artLink: "Explore the character art",
          project: "Heavy Wake",
          fyodor: "Fyodor",
          design: "Character design",
          arrivalAlt: "Fyodor balances a sabre on his shoulder against an aqua circle. The cover reads “Fyodor arrives at the island.”",
          posesAlt: "Standing and crouching studies of Fyodor in his violet jacket.",
          expressionsAlt: "Fyodor faces forward above two expressions, furious on the left and laughing on the right.",
          motion: "Character animation",
          pause: "Pause animations",
          play: "Play animations",
          walkAlt: "Fyodor’s four-frame walk cycle, facing right.",
          fightAlt: "Fyodor stands on the left. He swings his sword and the Coward recoils. After an idle beat, the Coward lunges and Fyodor takes the hit.",
          coward: "Coward",
          overworld: "Idles and walks",
          darioIdleAlt: "Dario at rest.",
          darioRightAlt: "Dario walking right.",
          dario: "Dario",
          velkaIdleAlt: "Velka at rest.",
          velkaRightAlt: "Velka walking right.",
          velka: "Velka",
          beekeeperIdleAlt: "The Beekeeper’s idle animation.",
          beekeeper: "Beekeeper",
          raulIdleAlt: "Raul’s idle animation.",
          raul: "Raul",
          portraits: "Dialogue portraits",
          fyodorPortraitAlt: "Fyodor’s in-game dialogue portrait, with a dark moustache, shaved temples and a green collar.",
          darioHappyAlt: "Dario’s smiling dialogue portrait.",
          darioConcernedAlt: "Dario’s concerned dialogue portrait.",
          velkaPortraitAlt: "Velka’s dialogue portrait.",
          beekeeperPortraitAlt: "The Beekeeper’s dialogue portrait.",
          raulPortraitAlt: "Raul’s dialogue portrait.",
          monsters: "Monster designs",
          cravenAlt: "A creature with a blue mane, a pale neck and a curled scorpion tail.",
          craven: "Craven",
          blemmyeAlt: "A club-carrying figure with eyes and a mouth in its torso.",
          blemmye: "Blemmye",
          defilerAlt: "A heavy grey figure slumps forward, one long arm reaching the ground.",
          defiler: "Defiler",
          cowardAlt: "A pale, long-limbed creature braced on two splayed hands.",
          gluttonAlt: "A red, tusked boar with a mossy ridge along its back.",
          glutton: "Glutton",
          idleOneAlt: "A rooted stalk with a small face hanging from its bowed tip.",
          idleOne: "Idle One",
          idleOneArmAlt: "A single crooked green shoot rising from a cluster of roots.",
          idleOneArm: "Idle One Arm",
          pettyOneAlt: "A small red-headed creature with yellow eyes and a curved blade.",
          pettyOne: "Petty One",
          cards: "Card designs and artworks",
          braceAlt: "Crossed blades in teal light, set into Fyodor’s cyan and violet card frame.",
          bloodflareAlt: "A magenta flame curls inside a red ornamental frame.",
          gambleAlt: "Two dice tumble inside a frame that shifts from orange to blue.",
          soulfireAlt: "A raised green hand glows inside the white combat frame.",
        },
        selectionStatus: "Work samples are being selected.",
        games: {
          heavyWake: {
            context: "MTD team project",
            description:
              "A dark-fantasy deckbuilding RPG. Recruit companions and fight tactical card battles as Fyodor searches a cursed island for a cure for his people.",
            contribution:
              "I was Heavy Wake’s main developer and implemented most of the game. I also directed the project, worked on game design, and created character and monster art, including Fyodor.",
          },
          yourSuffering: {
            contribution: "I made the game solo, writing all the code and creating all the art.",
          },
          uberDose: {
            context: "MTD Game Production team project",
            description:
              "A first-person shooter set in a research facility. Fight waves of mutated enemies and choose an upgrade between rounds to survive the next wave.",
            contribution: "I helped design the game and served as the team’s main developer.",
          },
          lecture: {
            context: "Unity team project",
            contribution: "I worked on the game design and was the main developer for our eye-tracking project.",
          },
          catMafia: {
            contribution: "I direct the project and work on its game design and development.",
          },
        },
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
