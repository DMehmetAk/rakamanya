<!-- Game: Count & Tap (Vibrant) -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>NumbleFun - Count &amp; Tap</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "primary-container": "#00bdfd",
              "on-tertiary-fixed": "#2d003f",
              "inverse-surface": "#0e0f08",
              "on-surface-variant": "#65655b",
              "surface": "#fffdf0",
              "outline": "#818176",
              "error-dim": "#9f0519",
              "surface-bright": "#fffdf0",
              "surface-container-highest": "#eae9d8",
              "primary-dim": "#005f81",
              "background": "#fffdf0",
              "on-primary-fixed-variant": "#003e56",
              "secondary-container": "#ffc3be",
              "on-background": "#383830",
              "secondary-dim": "#b10e1e",
              "surface-container-high": "#f0efdf",
              "tertiary-dim": "#9000c1",
              "surface-variant": "#eae9d8",
              "tertiary-container": "#e291ff",
              "on-secondary-fixed": "#70000d",
              "error-container": "#fb5151",
              "outline-variant": "#bbbaae",
              "secondary-fixed-dim": "#ffafaa",
              "tertiary-fixed": "#e291ff",
              "on-error-container": "#570008",
              "on-primary-container": "#003549",
              "on-primary": "#ffffff",
              "surface-dim": "#e4e3d2",
              "on-secondary": "#ffffff",
              "on-secondary-fixed-variant": "#a60018",
              "on-primary-fixed": "#001a27",
              "tertiary": "#a300da",
              "on-error": "#ffffff",
              "primary": "#006c92",
              "tertiary-fixed-dim": "#db7cff",
              "secondary": "#c31f29",
              "on-secondary-container": "#940014",
              "on-tertiary": "#ffffff",
              "on-tertiary-fixed-variant": "#600082",
              "surface-tint": "#006c92",
              "inverse-primary": "#00bdfd",
              "surface-container-low": "#fcfaec",
              "surface-container": "#f6f4e5",
              "secondary-fixed": "#ffc3be",
              "error": "#c0262d",
              "surface-container-lowest": "#ffffff",
              "primary-fixed": "#00bdfd",
              "primary-fixed-dim": "#00afea",
              "on-surface": "#383830",
              "inverse-on-surface": "#9e9d92",
              "on-tertiary-container": "#530071"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Plus Jakarta Sans"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            display: inline-block;
            line-height: 1;
        }
        .bouncy-icon:active {
            transform: scale(0.9);
        }
        .toy-shadow-blue {
            box-shadow: 0 6px 0 0 #006C92;
        }
        .toy-shadow-red {
            box-shadow: 0 6px 0 0 #A60018;
        }
        .toy-shadow-purple {
            box-shadow: 0 6px 0 0 #600082;
        }
        .toy-shadow-yellow {
            box-shadow: 0 6px 0 0 #C9A500;
        }
        .pressed-state:active {
            transform: translateY(4px);
            box-shadow: none;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface font-body text-on-surface min-h-screen flex flex-col">
<!-- TopAppBar -->
<nav class="bg-[#FFFDF0] dark:bg-slate-900 w-full pt-4 pb-2 px-6 sticky top-0 z-50">
<div class="flex justify-between items-center w-full max-w-screen-xl mx-auto">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center overflow-hidden border-4 border-white shadow-sm">
<img alt="Mascot" class="w-full h-full object-cover" data-alt="Close up of a 3D rendered googly-eyed yellow mascot with a friendly smile, bright lighting and soft clay texture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-uSpaAtyimxNRNrP8jF3oJMPUMy_OrEFd50i0JcBVW1IFKKfgGvCT_VH5XjrtZD4OHwAhSpxwJ4jGK2OPq6lZgeSON_WZq25uqHP8fSYUUG_wuTRTWuq4chldtGMnJC48VVSCiAI7P4Fm5tVjdwqANt1daHNdpMOoQuLXct4BRXXlkQcrvYcGoJrVlrjCDWGv1idx9_pD-u558licnZnH7SrBHrWihDBsEYoDJixVxFkeuurEN2jEgEj4nSv2ZhiZRLLlIVkxCCPI"/>
</div>
<span class="text-[#006C92] dark:text-sky-300 font-black text-3xl italic tracking-tight font-headline">NumbleFun</span>
</div>
<button class="text-[#383830] dark:text-slate-300 hover:scale-105 transition-transform duration-200 active:translate-y-1">
<span class="material-symbols-outlined text-4xl" data-icon="settings">settings</span>
</button>
</div>
</nav>
<!-- Main Content Canvas -->
<main class="flex-grow flex flex-col items-center px-6 py-4 max-w-screen-xl mx-auto w-full">
<!-- Header Instruction -->
<div class="w-full text-center mb-8">
<h1 class="font-headline font-black text-4xl md:text-5xl text-on-surface leading-tight tracking-tight">
                How many 🍎 do you see?
            </h1>
</div>
<!-- Progress Bar -->
<div class="w-full max-w-md bg-surface-container-highest h-8 rounded-full mb-12 p-1 relative">
<div class="bg-[#00D97E] h-full rounded-full w-2/3 flex items-center justify-end px-2 shadow-inner">
<div class="w-4 h-4 bg-white/40 rounded-full"></div>
</div>
</div>
<!-- Scattered Play Area -->
<div class="relative w-full aspect-square md:aspect-video bg-surface-container-low rounded-lg border-dashed border-4 border-outline-variant flex items-center justify-center overflow-hidden">
<!-- Scattered Items (Simulation of scattered chunky objects) -->
<!-- Item 1 (Already Tapped) -->
<button class="absolute top-[15%] left-[10%] w-24 h-24 md:w-32 md:h-32 bg-white rounded-xl shadow-lg flex items-center justify-center group pressed-state">
<img alt="Apple" class="w-4/5 h-4/5 object-contain" data-alt="A chunky, vibrant 3D cartoon red apple with a glossy finish and a single green leaf, high contrast toy style" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoBDKEj1TY3jDTVU76zRQdGOVYLAHEmL45NXkA7Eoc-rFUZOXQ2H51qe0YRB28BI29mWTg9eIvF-Nr9FYMF1igntZn5OnyiHMwXX6SfqB2XZXx0UFCsKvXMqv2AETQu8eTq9B-Y4xSLmGuzdVNXEfVyp2xSzTxbWaKQwzFiIshsrXh7tsj8VkroZoqUL_5pMQBS9OWxnVG2rO7EhBiH7Lc3AcZfmh3lZscxZFeQu2Rx19jZ1_C1XBKGZv4flrwQL-xM0qRhEzJHWBC"/>
<div class="absolute -top-3 -right-3 w-10 h-10 bg-[#00D97E] rounded-full border-4 border-white flex items-center justify-center shadow-md">
<span class="material-symbols-outlined text-white font-bold" data-icon="check">check</span>
</div>
</button>
<!-- Item 2 -->
<button class="absolute top-[45%] left-[25%] w-24 h-24 md:w-32 md:h-32 bg-white rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-transform pressed-state">
<img alt="Apple" class="w-4/5 h-4/5 object-contain" data-alt="Chunky 3D red apple toy with thick outlines and bright lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADEG08Nkz0IzrBiYjVSQCpIC124XMKdgTt4jIo9OZHiV35hDL5QJ0fYTW6AoJk42M-9BdASgcGL0PqfNj9keQiaul9mRoUdXiLbh7Sb5B0OsT4HWdegkhM2ivoSHd2rbIUY5CS7mWMUlovskcWboB72qb-2utHrimPpocXWTt17ww-90jIAxBMqz-ikl88pgKhjIkp_vVa-szD2r3_JA1R5iktCXmwyaCWO8XAOEwe-TJLXBmJ9jT3W51UXfqwafn68iXJ75IAWXev"/>
</button>
<!-- Item 3 -->
<button class="absolute top-[10%] right-[15%] w-24 h-24 md:w-32 md:h-32 bg-white rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-transform pressed-state">
<img alt="Apple" class="w-4/5 h-4/5 object-contain" data-alt="Vivid red plastic apple toy, rounded edges, studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARsFon95vx-GweuVMzyYJKNicfaZ_IdLGVYAix99rR6ZOixbICcqUxqaJewIoDj9l3hyXjI4GzOoua-2oowO6coRvRUFEG2f5JLMpZsri_IxcTlQ4pxp6_Jb_Ns26f1JkcgiCCmb3PaUkO207VMCgnx1fSjRAuT7R-sKxnK8oRnzcZ5pnRIk_8is2hkiBoeI_iQ1fwvF90IAS_m0wEEm6DFpBRSRn3WZZ0aMPi0j4_H7ULTDU0FK0AVyrrcNWl7SRnmKYx7GdJQmgF"/>
</button>
<!-- Item 4 (Already Tapped) -->
<button class="absolute bottom-[20%] right-[20%] w-24 h-24 md:w-32 md:h-32 bg-white rounded-xl shadow-lg flex items-center justify-center pressed-state">
<img alt="Apple" class="w-4/5 h-4/5 object-contain" data-alt="Chunky plastic apple toy with vibrant colors" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCX9x7UKPkWWFrVEN3G6jeHFGm7R1uysFaBBSQCtq8Ay15jVxghRAVgiA4JHlEAkNOrvb9S6Bvj7Xe8w2UYs1-hQEwUKehUojWQmCMGMCu_gv03UB4iBG8DovdBrGRgG15wC8vusUF5Ix81ZejFUyeDhsKfKp3PdF5Vu5ySP2MFmawmMw9HWGo4NJztteqKBSOvq4_K2u0BvxV29SUNpzNCM0WOB7AhD8jTI_QOxdA8KwBLMAzbOUB7TMoFB4nXO8AAUoTZOauauzFc"/>
<div class="absolute -top-3 -right-3 w-10 h-10 bg-[#00D97E] rounded-full border-4 border-white flex items-center justify-center shadow-md">
<span class="material-symbols-outlined text-white font-bold" data-icon="check">check</span>
</div>
</button>
<!-- Item 5 -->
<button class="absolute bottom-[10%] left-[40%] w-24 h-24 md:w-32 md:h-32 bg-white rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-transform pressed-state">
<img alt="Apple" class="w-4/5 h-4/5 object-contain" data-alt="Stylized 3D apple toy for children, bright and friendly aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6whtqf3pI2PMqHxOYfqDku1yVizvsHKO1GW9aVP1EGGRwpOcbKtIQOWTv2aYBHO6BGoKexyzLVjWVM8RwgcBD5uDIvNrk1rWejyjePWcpUZmggDmujNvxiuMpktvkE4wv1YVUx7eoyCcvPIiZ-HuOQflG74otqPw3u-W-ML2a9eQq4PGI7GblvfVWLTiZCjNEM7VL0VbPTxRPiojQYtOcmt0WnV0WC0ZDD59LYYqWlKP1SRxKd9BC7jRyt3YI3us6GUn76S1SIanm"/>
</button>
</div>
<!-- Answer Selection Area -->
<div class="w-full mt-12 mb-24">
<div class="grid grid-cols-2 md:grid-cols-4 gap-6">
<!-- Option 3 -->
<button class="bg-[#FFCC00] text-white py-6 rounded-lg text-5xl font-black toy-shadow-yellow pressed-state flex items-center justify-center min-h-[100px]">
                    3
                </button>
<!-- Option 5 (Correct State Focus) -->
<button class="bg-[#00BFFF] text-white py-6 rounded-lg text-5xl font-black toy-shadow-blue pressed-state flex items-center justify-center min-h-[100px] ring-8 ring-[#00BFFF]/20">
                    5
                </button>
<!-- Option 4 -->
<button class="bg-[#FF4D4D] text-white py-6 rounded-lg text-5xl font-black toy-shadow-red pressed-state flex items-center justify-center min-h-[100px]">
                    4
                </button>
<!-- Option 6 -->
<button class="bg-[#BF00FF] text-white py-6 rounded-lg text-5xl font-black toy-shadow-purple pressed-state flex items-center justify-center min-h-[100px]">
                    6
                </button>
</div>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-safe h-24 bg-[#FFFDF0] dark:bg-slate-900 rounded-t-[40px] border-t-4 border-[#FCFAEC] dark:border-slate-800 shadow-[0_-8px_0_0_rgba(0,0,0,0.05)]">
<!-- Play Tab (Active) -->
<button class="flex flex-col items-center justify-center bg-[#00BFFF] text-white rounded-full px-8 py-3 mb-2 scale-110 shadow-[0_4px_0_0_#006C92] active:translate-y-1 transition-all duration-100">
<span class="material-symbols-outlined text-3xl" data-icon="videogame_asset" style="font-variation-settings: 'FILL' 1;">videogame_asset</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Play</span>
</button>
<!-- Awards Tab -->
<button class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full active:translate-y-1 transition-all duration-100">
<span class="material-symbols-outlined text-3xl" data-icon="military_tech">military_tech</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Awards</span>
</button>
<!-- Help Tab -->
<button class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full active:translate-y-1 transition-all duration-100">
<span class="material-symbols-outlined text-3xl" data-icon="help_center">help_center</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Help</span>
</button>
</nav>
<!-- Hint Button (Contextual FAB) -->
<button class="fixed bottom-32 right-6 w-20 h-20 bg-[#FFCC00] rounded-full toy-shadow-yellow flex items-center justify-center z-40 active:translate-y-1 active:shadow-none transition-all duration-100">
<span class="material-symbols-outlined text-4xl text-white" data-icon="lightbulb" style="font-variation-settings: 'FILL' 1;">lightbulb</span>
</button>
</body></html>

<!-- Level Complete! (Vibrant) -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>NumbleFun - Level Complete!</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "primary-container": "#00bdfd",
              "on-tertiary-fixed": "#2d003f",
              "inverse-surface": "#0e0f08",
              "on-surface-variant": "#65655b",
              "surface": "#fffdf0",
              "outline": "#818176",
              "error-dim": "#9f0519",
              "surface-bright": "#fffdf0",
              "surface-container-highest": "#eae9d8",
              "primary-dim": "#005f81",
              "background": "#fffdf0",
              "on-primary-fixed-variant": "#003e56",
              "secondary-container": "#ffc3be",
              "on-background": "#383830",
              "secondary-dim": "#b10e1e",
              "surface-container-high": "#f0efdf",
              "tertiary-dim": "#9000c1",
              "surface-variant": "#eae9d8",
              "tertiary-container": "#e291ff",
              "on-secondary-fixed": "#70000d",
              "error-container": "#fb5151",
              "outline-variant": "#bbbaae",
              "secondary-fixed-dim": "#ffafaa",
              "tertiary-fixed": "#e291ff",
              "on-error-container": "#570008",
              "on-primary-container": "#003549",
              "on-primary": "#ffffff",
              "surface-dim": "#e4e3d2",
              "on-secondary": "#ffffff",
              "on-secondary-fixed-variant": "#a60018",
              "on-primary-fixed": "#001a27",
              "tertiary": "#a300da",
              "on-error": "#ffffff",
              "primary": "#006c92",
              "tertiary-fixed-dim": "#db7cff",
              "secondary": "#c31f29",
              "on-secondary-container": "#940014",
              "on-tertiary": "#ffffff",
              "on-tertiary-fixed-variant": "#600082",
              "surface-tint": "#006c92",
              "inverse-primary": "#00bdfd",
              "surface-container-low": "#fcfaec",
              "surface-container": "#f6f4e5",
              "secondary-fixed": "#ffc3be",
              "error": "#c0262d",
              "surface-container-lowest": "#ffffff",
              "primary-fixed": "#00bdfd",
              "primary-fixed-dim": "#00afea",
              "on-surface": "#383830",
              "inverse-on-surface": "#9e9d92",
              "on-tertiary-container": "#530071"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Plus Jakarta Sans"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      }
      .perspective-text {
        text-shadow: 0 8px 0 rgba(0,0,0,0.1);
      }
      .bg-confetti {
        background-image: radial-gradient(circle, #00bdfd 10%, transparent 10.5%),
                          radial-gradient(circle, #c31f29 10%, transparent 10.5%),
                          radial-gradient(circle, #facc15 10%, transparent 10.5%);
        background-size: 40px 40px, 60px 60px, 50px 50px;
        background-position: 0 0, 20px 20px, 10px 30px;
        opacity: 0.15;
      }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface font-body text-on-surface min-h-screen overflow-hidden relative">
<!-- Celebration Background Layers -->
<div class="absolute inset-0 bg-confetti pointer-events-none"></div>
<div class="absolute inset-0 bg-gradient-to-b from-transparent to-surface-container-low/50 pointer-events-none"></div>
<!-- Main Content Container -->
<main class="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 text-center">
<!-- Top Section: Mascot and Victory Header -->
<div class="mb-8">
<div class="relative inline-block mb-4">
<!-- Mascot -->
<img alt="Googly-eyed yellow mascot jumping for joy" class="w-40 h-40 md:w-56 md:h-56 drop-shadow-xl" data-alt="a cute round yellow cartoon mascot with large googly eyes and a wide happy smile jumping in the air with arms raised in joy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBto-NYDy9TwhoV8J44XWu4hFAmugHkBZvm_n28_wYs3IYdwyWJsgkyXb6e7xiEpRunT8u9Q7v2zXQ_fX6OrOpGvVEMpOdH1buwLXi4so1B6v-dTIDifq-QaK7CoK5afSUhl1tDphXUwL7nTdXf-a3OBXK31B5u_6jbcT9zWbO0tLd9dP9rlm_sM3Te1PFlXZYMSBrZskxlffMkztxDnYVgeINDsUF2809YDpPDv_xiV_t0HpYBLScZbpGgigTmV7PehYQgl3ceMRHt"/>
<!-- Stars Overlay -->
<div class="absolute -top-4 -left-4">
<span class="material-symbols-outlined text-yellow-400 text-6xl" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<div class="absolute -top-8 right-2">
<span class="material-symbols-outlined text-yellow-400 text-8xl" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<div class="absolute top-12 -right-8">
<span class="material-symbols-outlined text-yellow-400 text-5xl" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
</div>
<h1 class="font-headline font-black text-6xl md:text-8xl text-primary perspective-text tracking-tighter transform -rotate-2">
                YOU DID IT! 🏆
            </h1>
</div>
<!-- Center Section: Score Card -->
<div class="bg-surface-container-lowest p-8 md:p-12 rounded-xl shadow-2xl border-b-8 border-surface-container-highest max-w-md w-full mb-12 transform rotate-1">
<p class="font-headline font-bold text-on-surface-variant text-xl uppercase tracking-widest mb-2">Total Score</p>
<div class="flex items-center justify-center gap-4">
<span class="font-headline font-black text-7xl md:text-9xl text-tertiary">2,450</span>
<div class="bg-tertiary-container/30 p-2 rounded-full">
<span class="material-symbols-outlined text-tertiary text-4xl" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
</div>
</div>
<!-- Progress Pill -->
<div class="mt-8 bg-surface-container-highest h-8 rounded-full overflow-hidden relative border-4 border-surface-container-highest">
<div class="bg-gradient-to-r from-primary-fixed to-primary-container h-full w-[85%] rounded-full relative">
<div class="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-white/40 rounded-full"></div>
</div>
</div>
<p class="mt-3 font-bold text-on-surface-variant">Level 5 Mastered!</p>
</div>
<!-- Floating Rewards Visual -->
<div class="flex gap-4 mb-12">
<div class="bg-yellow-100 p-4 rounded-full border-b-4 border-yellow-300 transform -rotate-6">
<span class="material-symbols-outlined text-yellow-600 text-4xl" style="font-variation-settings: 'FILL' 1;">monetization_on</span>
</div>
<div class="bg-primary-container/20 p-4 rounded-full border-b-4 border-primary-container/40 transform translate-y-2">
<span class="material-symbols-outlined text-primary text-4xl" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
</div>
<div class="bg-secondary-container/30 p-4 rounded-full border-b-4 border-secondary-container transform rotate-12">
<span class="material-symbols-outlined text-secondary text-4xl" style="font-variation-settings: 'FILL' 1;">favorite</span>
</div>
</div>
<!-- Navigation / Action Buttons -->
<div class="flex flex-col md:flex-row gap-6 w-full max-w-xl px-4">
<!-- Home Button -->
<button class="flex-1 group relative transition-all active:translate-y-1">
<div class="absolute inset-0 bg-primary-dim rounded-full translate-y-2"></div>
<div class="relative bg-primary text-white py-6 px-10 rounded-full font-headline font-black text-2xl flex items-center justify-center gap-3 group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-3xl">home</span>
                    Home
                </div>
</button>
<!-- Play Again Button -->
<button class="flex-[1.5] group relative transition-all active:translate-y-1">
<div class="absolute inset-0 bg-secondary-dim rounded-full translate-y-2"></div>
<div class="relative bg-secondary text-white py-6 px-12 rounded-full font-headline font-black text-3xl flex items-center justify-center gap-4 group-hover:-translate-y-1 transition-transform">
<span class="material-symbols-outlined text-4xl" style="font-variation-settings: 'FILL' 1;">replay</span>
                    Play Again
                </div>
</button>
</div>
<!-- Trophy Sparkles Decorations (Floating Randomly) -->
<div class="fixed top-20 left-10 md:left-40 opacity-40 animate-pulse">
<span class="material-symbols-outlined text-yellow-500 text-5xl">auto_fix_high</span>
</div>
<div class="fixed bottom-40 right-10 md:right-40 opacity-40 animate-pulse delay-75">
<span class="material-symbols-outlined text-primary text-6xl">flare</span>
</div>
<div class="fixed top-1/2 left-4 md:left-20 opacity-30">
<span class="material-symbols-outlined text-tertiary text-4xl">celebration</span>
</div>
</main>
<!-- Hidden Component Definitions (for future navigation if required) -->
<!-- TopAppBar would be suppressed here as per UI hierarchy for transactional/focused screens -->
<!-- BottomNavBar would be suppressed here to focus on victory -->
<div class="fixed top-0 left-0 w-full p-6 flex justify-between items-center pointer-events-none z-50">
<div class="flex items-center gap-3 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border-2 border-primary-container">
<img alt="NumbleFun Avatar" class="w-10 h-10 rounded-full" data-alt="Close up of a cute yellow mascot head with big eyes and a friendly expression" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYocQE53O3uiTV_SYvUsd1LDTvKxVPnOFh16wNzxv_Yf0TO9VuTGMRlyAF2vFtIdLfPIs67Hm-D9lQ8_Sy3wEJg4fOxJ4vVRmkD-6EZeQfjq43VZLDhLPYdcJFVUGKwsocKL1c_ccSNO7qe4MVhkNq8T8dTgSADBwsJqCyDYFug0LqXV4gQxd5eoCq0gd9Lpgj3Y_-jEisUl-vxJbxAlTJuVCJmpnf_HoGe6F8aOwG-Hq0hBFlj-65h3HXwKh931hUThbMhSMz5Erb"/>
<span class="font-headline font-black text-xl italic text-primary">NumbleFun</span>
</div>
<div class="bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg border-2 border-secondary-container">
<span class="material-symbols-outlined text-secondary" data-icon="settings">settings</span>
</div>
</div>
</body></html>

<!-- Game: Double Trouble (Vibrant) -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "primary-container": "#00bdfd",
              "on-tertiary-fixed": "#2d003f",
              "inverse-surface": "#0e0f08",
              "on-surface-variant": "#65655b",
              "surface": "#fffdf0",
              "outline": "#818176",
              "error-dim": "#9f0519",
              "surface-bright": "#fffdf0",
              "surface-container-highest": "#eae9d8",
              "primary-dim": "#005f81",
              "background": "#fffdf0",
              "on-primary-fixed-variant": "#003e56",
              "secondary-container": "#ffc3be",
              "on-background": "#383830",
              "secondary-dim": "#b10e1e",
              "surface-container-high": "#f0efdf",
              "tertiary-dim": "#9000c1",
              "surface-variant": "#eae9d8",
              "tertiary-container": "#e291ff",
              "on-secondary-fixed": "#70000d",
              "error-container": "#fb5151",
              "outline-variant": "#bbbaae",
              "secondary-fixed-dim": "#ffafaa",
              "tertiary-fixed": "#e291ff",
              "on-error-container": "#570008",
              "on-primary-container": "#003549",
              "on-primary": "#ffffff",
              "surface-dim": "#e4e3d2",
              "on-secondary": "#ffffff",
              "on-secondary-fixed-variant": "#a60018",
              "on-primary-fixed": "#001a27",
              "tertiary": "#a300da",
              "on-error": "#ffffff",
              "primary": "#006c92",
              "tertiary-fixed-dim": "#db7cff",
              "secondary": "#c31f29",
              "on-secondary-container": "#940014",
              "on-tertiary": "#ffffff",
              "on-tertiary-fixed-variant": "#600082",
              "surface-tint": "#006c92",
              "inverse-primary": "#00bdfd",
              "surface-container-low": "#fcfaec",
              "surface-container": "#f6f4e5",
              "secondary-fixed": "#ffc3be",
              "error": "#c0262d",
              "surface-container-lowest": "#ffffff",
              "primary-fixed": "#00bdfd",
              "primary-fixed-dim": "#00afea",
              "on-surface": "#383830",
              "inverse-on-surface": "#9e9d92",
              "on-tertiary-container": "#530071"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Plus Jakarta Sans"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bounce-in {
            animation: bounceIn 0.5s ease-out;
        }
        @keyframes bounceIn {
            0% { transform: scale(0.9); opacity: 0; }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); opacity: 1; }
        }
        .pressable-button {
            transition: all 0.1s ease;
            box-shadow: 0 6px 0 0 rgba(0,0,0,0.15);
        }
        .pressable-button:active {
            transform: translateY(4px);
            box-shadow: 0 2px 0 0 rgba(0,0,0,0.15);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface font-body text-on-surface min-h-screen flex flex-col">
<!-- Top Navigation Shell -->
<header class="bg-[#FFFDF0] dark:bg-slate-900 w-full pt-4 pb-2 px-6">
<nav class="flex justify-between items-center w-full max-w-screen-xl mx-auto">
<div class="flex items-center gap-3">
<div class="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center overflow-hidden border-4 border-surface-container-highest">
<img alt="Googly-eyed yellow mascot smiling" data-alt="cute cartoon yellow robot mascot with big googly eyes and a friendly wide smile on a sky blue background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5MGoqR1Nu8dFhZjJNcdLNM16P2XUulsK9K1UFFXmyuD4LM6q6Pr4kwNsX5HUxUgVyY0--5NQz9ljQTkYDPlj5xVB6IA_A571Kr7HVr52gwtO7FkSzKhJ0ahG8mG-En4U7teqSQYJfSZmsDg1sMBfz8HAFRQtDmpDW4G6JvKPp7pSMFJKsw_H78E_f0a-H5n5ojKbkmqMheFHpDfTz-66kI-l7PSwg7cdVx6Nf2H9b2qAVW6Y99l6C16WElv9ClmZushMAtkftR3FV"/>
</div>
<span class="text-[#006C92] dark:text-sky-300 font-black text-3xl italic tracking-tight">NumbleFun</span>
</div>
<div class="hidden md:flex items-center gap-8">
<button class="text-[#00BFFF] scale-110 font-black flex flex-col items-center gap-1 hover:scale-105 transition-transform duration-200 active:translate-y-1">
<span class="material-symbols-outlined" data-icon="videogame_asset" style="font-variation-settings: 'FILL' 1;">videogame_asset</span>
<span class="text-xs uppercase tracking-widest">Play</span>
</button>
<button class="text-[#383830] dark:text-slate-300 font-bold flex flex-col items-center gap-1 hover:scale-105 transition-transform duration-200 active:translate-y-1">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
<span class="text-xs uppercase tracking-widest">Awards</span>
</button>
<button class="text-[#383830] dark:text-slate-300 font-bold flex flex-col items-center gap-1 hover:scale-105 transition-transform duration-200 active:translate-y-1">
<span class="material-symbols-outlined" data-icon="help_center">help_center</span>
<span class="text-xs uppercase tracking-widest">Help</span>
</button>
</div>
<button class="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors active:scale-95">
<span class="material-symbols-outlined text-primary" data-icon="settings">settings</span>
</button>
</nav>
</header>
<!-- Main Game Canvas -->
<main class="flex-grow flex flex-col items-center justify-center px-4 py-8 max-w-2xl mx-auto w-full">
<!-- Game Progress Header -->
<div class="w-full mb-12 text-center space-y-4">
<h1 class="font-headline font-black text-4xl md:text-5xl text-primary tracking-tight bounce-in">
                🎯 Find the Double!
            </h1>
<div class="w-full bg-surface-container-highest h-6 rounded-full overflow-hidden p-1">
<div class="bg-primary-container h-full rounded-full w-2/3 relative">
<div class="absolute inset-0 bg-white/20 rounded-full"></div>
</div>
</div>
</div>
<!-- Character & Question Area -->
<div class="relative w-full flex flex-col items-center mb-12">
<!-- Score Bubble (Hidden by default, used for interaction visual) -->
<div class="absolute -top-12 right-12 bg-tertiary-container text-on-tertiary-container px-4 py-2 rounded-full font-black text-xl shadow-lg border-b-4 border-on-tertiary-fixed/20 animate-bounce">
                +10 pts
            </div>
<div class="w-64 h-64 mb-8">
<img alt="Cartoon robot mascot" class="w-full h-full object-contain" data-alt="Friendly chunky blue and white robot holding two bright yellow wooden signs, standing on a soft cream background, studio lighting, 3D clay style" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_KBYugJhnuwyjxMzkNr9saf5XUowFZgIPdhGpdVwiEKqD4W8deNzXwbPd_KNpk1KpcIbgdAp0-YPyrSzWiUdtZKiVkvGRPwTyWsylsu8ciB_JhxylgXLrhlCh30e8_1n91Sx2r7i_Nxi7O0iWE9ulhogUpgwtLtktvfA8Kq-qrX2AyfKcgOm7E4g7hG3AE8Ma98Y3B1UV1qKCRmuo-0UJeUjUSFWgM5xjTXPcIRQgWIskxNOV03DOjziRoT9Oeh-ydczkhOPjpynC"/>
</div>
<!-- Question Bubble -->
<div class="relative bg-white p-8 rounded-xl border-4 border-surface-container-high shadow-[0_8px_0_0_#eae9d8] max-w-xs w-full text-center">
<div class="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-white border-r-4 border-b-4 border-surface-container-high rotate-45"></div>
<p class="font-headline font-black text-3xl text-on-surface">
                    What is <span class="text-secondary">2 x 8</span>?
                </p>
</div>
</div>
<!-- Answer Grid -->
<div class="grid grid-cols-2 gap-6 w-full max-w-md">
<!-- Option 1: Wrong (Yellow) -->
<button class="pressable-button group h-32 bg-[#FFD700] rounded-lg border-b-[8px] border-[#B8860B] flex items-center justify-center p-4 transition-all active:translate-y-1 active:border-b-[2px]">
<span class="text-white font-black text-5xl drop-shadow-md group-hover:scale-110 transition-transform">14</span>
</button>
<!-- Option 2: Correct (Sky Blue) -->
<button class="pressable-button group h-32 bg-primary-container rounded-lg border-b-[8px] border-primary-dim flex items-center justify-center p-4 transition-all active:translate-y-1 active:border-b-[2px]">
<span class="text-white font-black text-5xl drop-shadow-md group-hover:scale-110 transition-transform">16</span>
</button>
<!-- Option 3: Wrong (Coral) -->
<button class="pressable-button group h-32 bg-secondary rounded-lg border-b-[8px] border-secondary-dim flex items-center justify-center p-4 transition-all active:translate-y-1 active:border-b-[2px]">
<span class="text-white font-black text-5xl drop-shadow-md group-hover:scale-110 transition-transform">18</span>
</button>
<!-- Option 4: Wrong (Purple) -->
<button class="pressable-button group h-32 bg-tertiary rounded-lg border-b-[8px] border-tertiary-dim flex items-center justify-center p-4 transition-all active:translate-y-1 active:border-b-[2px]">
<span class="text-white font-black text-5xl drop-shadow-md group-hover:scale-110 transition-transform">12</span>
</button>
</div>
</main>
<!-- Bottom Navigation Shell (Mobile) -->
<footer class="md:hidden bg-[#FFFDF0] dark:bg-slate-900 fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-safe h-24 rounded-t-[40px] border-t-4 border-[#FCFAEC] dark:border-slate-800 shadow-[0_-8px_0_0_rgba(0,0,0,0.05)]">
<button class="flex flex-col items-center justify-center bg-[#00BFFF] text-white rounded-full px-8 py-3 mb-2 scale-110 shadow-[0_4px_0_0_#006C92] active:translate-y-1 active:shadow-none transition-all duration-100">
<span class="material-symbols-outlined" data-icon="videogame_asset" style="font-variation-settings: 'FILL' 1;">videogame_asset</span>
<span class="font-headline font-bold text-sm">Play</span>
</button>
<button class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full active:translate-y-1 transition-all duration-100">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
<span class="font-headline font-bold text-sm">Awards</span>
</button>
<button class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full active:translate-y-1 transition-all duration-100">
<span class="material-symbols-outlined" data-icon="help_center">help_center</span>
<span class="font-headline font-bold text-sm">Help</span>
</button>
</footer>
<!-- Spacer for mobile nav -->
<div class="h-24 md:hidden"></div>
</body></html>

<!-- Game: Missing Number (Vibrant) -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>NumbleFun - What Comes Next?</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "primary-container": "#00bdfd",
              "on-tertiary-fixed": "#2d003f",
              "inverse-surface": "#0e0f08",
              "on-surface-variant": "#65655b",
              "surface": "#fffdf0",
              "outline": "#818176",
              "error-dim": "#9f0519",
              "surface-bright": "#fffdf0",
              "surface-container-highest": "#eae9d8",
              "primary-dim": "#005f81",
              "background": "#fffdf0",
              "on-primary-fixed-variant": "#003e56",
              "secondary-container": "#ffc3be",
              "on-background": "#383830",
              "secondary-dim": "#b10e1e",
              "surface-container-high": "#f0efdf",
              "tertiary-dim": "#9000c1",
              "surface-variant": "#eae9d8",
              "tertiary-container": "#e291ff",
              "on-secondary-fixed": "#70000d",
              "error-container": "#fb5151",
              "outline-variant": "#bbbaae",
              "secondary-fixed-dim": "#ffafaa",
              "tertiary-fixed": "#e291ff",
              "on-error-container": "#570008",
              "on-primary-container": "#003549",
              "on-primary": "#ffffff",
              "surface-dim": "#e4e3d2",
              "on-secondary": "#ffffff",
              "on-secondary-fixed-variant": "#a60018",
              "on-primary-fixed": "#001a27",
              "tertiary": "#a300da",
              "on-error": "#ffffff",
              "primary": "#006c92",
              "tertiary-fixed-dim": "#db7cff",
              "secondary": "#c31f29",
              "on-secondary-container": "#940014",
              "on-tertiary": "#ffffff",
              "on-tertiary-fixed-variant": "#600082",
              "surface-tint": "#006c92",
              "inverse-primary": "#00bdfd",
              "surface-container-low": "#fcfaec",
              "surface-container": "#f6f4e5",
              "secondary-fixed": "#ffc3be",
              "error": "#c0262d",
              "surface-container-lowest": "#ffffff",
              "primary-fixed": "#00bdfd",
              "primary-fixed-dim": "#00afea",
              "on-surface": "#383830",
              "inverse-on-surface": "#9e9d92",
              "on-tertiary-container": "#530071"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Plus Jakarta Sans"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      }
      .bento-inner-glow {
        box-shadow: inset 0 2px 4px 0 rgba(255, 255, 255, 0.3);
      }
      .train-carriage {
        box-shadow: 0 8px 0 0 rgba(0,0,0,0.05);
      }
      .answer-card {
        transition: transform 0.1s ease, box-shadow 0.1s ease;
      }
      .answer-card:active {
        transform: translateY(4px);
        box-shadow: none !important;
      }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-background font-body min-h-screen flex flex-col overflow-x-hidden">
<!-- TopAppBar -->
<header class="bg-[#FFFDF0] dark:bg-slate-900 w-full pt-4 pb-2 px-6 sticky top-0 z-50">
<div class="flex justify-between items-center w-full max-w-screen-xl mx-auto">
<div class="flex items-center gap-3 hover:scale-105 transition-transform duration-200 cursor-pointer active:translate-y-1 transition-all duration-150">
<div class="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center overflow-hidden border-4 border-white shadow-sm">
<img alt="Mascot" class="w-full h-full object-cover" data-alt="Googly-eyed yellow mascot smiling with a friendly expression on a bright blue background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_HcTHZUeq8VlHSLXhec_Mndw_ErO2eBoUgsC1LeN9l3Zra3D-wH8jXSY8J41B-MUgOxmlGs_0ip05xA2oRkzW8iF4GzIR4UOD2XrBQHnV9TD2Z6aR7HMPiqcHn9KVkpf__aiVMXD26WbwftCMzoZZYzl1hvlu2XyMHbMww-q_rTSiOISWgFGwoY6ZHyJcXsZzmakMdjs-VAln7BJwZ-tEysB6Iy7HeiVRP-8Prbus7Tt4hF99q4pejRip4uu_YqNe0dM7c2FLw_9n"/>
</div>
<span class="text-[#006C92] dark:text-sky-300 font-black text-3xl italic font-headline tracking-tight">NumbleFun</span>
</div>
<button class="text-[#383830] dark:text-slate-300 hover:scale-105 transition-transform duration-200 active:translate-y-1 transition-all duration-150">
<span class="material-symbols-outlined text-3xl" data-icon="settings">settings</span>
</button>
</div>
</header>
<!-- Main Game Canvas -->
<main class="flex-1 w-full max-w-screen-xl mx-auto px-6 py-8 flex flex-col items-center justify-center gap-12 mb-24">
<!-- Header Instruction -->
<div class="text-center space-y-2">
<h1 class="font-headline font-black text-4xl md:text-5xl tracking-tight text-on-background">
                🔍 What comes next?
            </h1>
<p class="text-primary font-bold text-lg">Follow the pattern to help the train move!</p>
</div>
<!-- The Number Train -->
<div class="relative w-full overflow-x-auto pb-12 hide-scrollbar flex justify-center">
<div class="flex items-end gap-3 min-w-max px-8">
<!-- Engine -->
<div class="relative flex flex-col items-center">
<div class="w-24 h-24 bg-primary-container rounded-t-3xl rounded-b-lg relative flex items-center justify-center border-b-8 border-primary-dim train-carriage">
<div class="absolute -top-6 left-1/2 -translate-x-1/2 w-8 h-8 bg-secondary rounded-t-lg border-b-4 border-secondary-dim"></div>
<div class="flex gap-2">
<div class="w-4 h-4 bg-white rounded-full flex items-center justify-center">
<div class="w-2 h-2 bg-on-background rounded-full"></div>
</div>
<div class="w-4 h-4 bg-white rounded-full flex items-center justify-center">
<div class="w-2 h-2 bg-on-background rounded-full"></div>
</div>
</div>
<div class="absolute bottom-2 w-10 h-2 bg-white/30 rounded-full"></div>
</div>
<div class="flex gap-4 -mt-2">
<div class="w-8 h-8 bg-on-background rounded-full border-4 border-surface-container-highest"></div>
<div class="w-8 h-8 bg-on-background rounded-full border-4 border-surface-container-highest"></div>
</div>
</div>
<!-- Carriage 1 (Number 2) -->
<div class="relative flex flex-col items-center">
<div class="w-24 h-20 bg-secondary-container rounded-2xl flex items-center justify-center border-b-8 border-secondary-dim train-carriage">
<span class="font-headline font-black text-4xl text-on-secondary-container">2</span>
</div>
<div class="flex gap-4 -mt-2">
<div class="w-8 h-8 bg-on-background rounded-full border-4 border-surface-container-highest"></div>
<div class="w-8 h-8 bg-on-background rounded-full border-4 border-surface-container-highest"></div>
</div>
<div class="absolute -left-4 bottom-10 w-4 h-2 bg-outline-variant rounded-full"></div>
</div>
<!-- Carriage 2 (Number 4) -->
<div class="relative flex flex-col items-center">
<div class="w-24 h-20 bg-tertiary-container rounded-2xl flex items-center justify-center border-b-8 border-on-tertiary-fixed-variant train-carriage">
<span class="font-headline font-black text-4xl text-on-tertiary-container">4</span>
</div>
<div class="flex gap-4 -mt-2">
<div class="w-8 h-8 bg-on-background rounded-full border-4 border-surface-container-highest"></div>
<div class="w-8 h-8 bg-on-background rounded-full border-4 border-surface-container-highest"></div>
</div>
<div class="absolute -left-4 bottom-10 w-4 h-2 bg-outline-variant rounded-full"></div>
</div>
<!-- Carriage 3 (Number 6) -->
<div class="relative flex flex-col items-center">
<div class="w-24 h-20 bg-primary-fixed-dim rounded-2xl flex items-center justify-center border-b-8 border-primary-dim train-carriage">
<span class="font-headline font-black text-4xl text-on-primary-container">6</span>
</div>
<div class="flex gap-4 -mt-2">
<div class="w-8 h-8 bg-on-background rounded-full border-4 border-surface-container-highest"></div>
<div class="w-8 h-8 bg-on-background rounded-full border-4 border-surface-container-highest"></div>
</div>
<div class="absolute -left-4 bottom-10 w-4 h-2 bg-outline-variant rounded-full"></div>
</div>
<!-- Carriage 4 (Missing Number ?) -->
<div class="relative flex flex-col items-center">
<div class="w-24 h-20 bg-surface-container-highest rounded-2xl flex items-center justify-center border-4 border-dashed border-outline-variant border-b-8 train-carriage">
<span class="material-symbols-outlined text-4xl text-outline-variant" data-icon="question_mark">question_mark</span>
</div>
<div class="flex gap-4 -mt-2">
<div class="w-8 h-8 bg-on-background rounded-full border-4 border-surface-container-highest"></div>
<div class="w-8 h-8 bg-on-background rounded-full border-4 border-surface-container-highest"></div>
</div>
<div class="absolute -left-4 bottom-10 w-4 h-2 bg-outline-variant rounded-full"></div>
</div>
</div>
</div>
<!-- Answer Tiles Grid -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-2xl">
<!-- Option 7 -->
<button class="answer-card group relative bg-surface-container-lowest p-8 rounded-xl border-b-8 border-surface-container-highest shadow-sm hover:bg-surface-container-low">
<span class="font-headline font-black text-5xl text-on-surface group-hover:scale-110 transition-transform block">7</span>
</button>
<!-- Option 8 (Correct) -->
<button class="answer-card group relative bg-primary-container p-8 rounded-xl border-b-8 border-primary-dim shadow-[0_8px_0_0_#006c92] hover:bg-primary-fixed">
<span class="font-headline font-black text-5xl text-white group-hover:scale-110 transition-transform block">8</span>
<div class="absolute -top-4 -right-4 w-10 h-10 bg-tertiary-container rounded-full flex items-center justify-center border-4 border-white shadow-lg rotate-12">
<span class="material-symbols-outlined text-white text-xl" data-icon="star" data-weight="fill" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
</button>
<!-- Option 9 -->
<button class="answer-card group relative bg-surface-container-lowest p-8 rounded-xl border-b-8 border-surface-container-highest shadow-sm hover:bg-surface-container-low">
<span class="font-headline font-black text-5xl text-on-surface group-hover:scale-110 transition-transform block">9</span>
</button>
<!-- Option 10 -->
<button class="answer-card group relative bg-surface-container-lowest p-8 rounded-xl border-b-8 border-surface-container-highest shadow-sm hover:bg-surface-container-low">
<span class="font-headline font-black text-5xl text-on-surface group-hover:scale-110 transition-transform block">10</span>
</button>
</div>
<!-- Progress/Action Section -->
<div class="w-full max-w-md bg-surface-container-low p-6 rounded-3xl flex flex-col gap-4">
<div class="flex justify-between items-center mb-2">
<span class="font-bold text-on-surface-variant">Level 3 Progress</span>
<span class="font-black text-primary">75%</span>
</div>
<div class="h-6 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full w-3/4 bg-primary-container rounded-full relative">
<div class="absolute inset-0 bg-white/20 rounded-full mix-blend-overlay"></div>
</div>
</div>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-safe h-24 bg-[#FFFDF0] dark:bg-slate-900 rounded-t-[40px] border-t-4 border-[#FCFAEC] dark:border-slate-800 shadow-[0_-8px_0_0_rgba(0,0,0,0.05)]">
<a class="flex flex-col items-center justify-center bg-[#00BFFF] text-white rounded-full px-8 py-3 mb-2 scale-110 shadow-[0_4px_0_0_#006C92] transition-all duration-100 active:translate-y-1 active:shadow-none" href="#">
<span class="material-symbols-outlined" data-icon="videogame_asset">videogame_asset</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Play</span>
</a>
<a class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full transition-all duration-100 active:translate-y-1" href="#">
<span class="material-symbols-outlined" data-icon="military_tech">military_tech</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Awards</span>
</a>
<a class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full transition-all duration-100 active:translate-y-1" href="#">
<span class="material-symbols-outlined" data-icon="help_center">help_center</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Help</span>
</a>
</nav>
<!-- Decorative Elements -->
<div class="fixed top-24 -left-12 w-48 h-48 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"></div>
<div class="fixed bottom-32 -right-12 w-64 h-64 bg-tertiary/10 rounded-full blur-3xl pointer-events-none"></div>
</body></html>

<!-- Home: Mode Selection (Vibrant) -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>NumbleFun - Play &amp; Learn</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "primary-container": "#00bdfd",
              "on-tertiary-fixed": "#2d003f",
              "inverse-surface": "#0e0f08",
              "on-surface-variant": "#65655b",
              "surface": "#fffdf0",
              "outline": "#818176",
              "error-dim": "#9f0519",
              "surface-bright": "#fffdf0",
              "surface-container-highest": "#eae9d8",
              "primary-dim": "#005f81",
              "background": "#fffdf0",
              "on-primary-fixed-variant": "#003e56",
              "secondary-container": "#ffc3be",
              "on-background": "#383830",
              "secondary-dim": "#b10e1e",
              "surface-container-high": "#f0efdf",
              "tertiary-dim": "#9000c1",
              "surface-variant": "#eae9d8",
              "tertiary-container": "#e291ff",
              "on-secondary-fixed": "#70000d",
              "error-container": "#fb5151",
              "outline-variant": "#bbbaae",
              "secondary-fixed-dim": "#ffafaa",
              "tertiary-fixed": "#e291ff",
              "on-error-container": "#570008",
              "on-primary-container": "#003549",
              "on-primary": "#ffffff",
              "surface-dim": "#e4e3d2",
              "on-secondary": "#ffffff",
              "on-secondary-fixed-variant": "#a60018",
              "on-primary-fixed": "#001a27",
              "tertiary": "#a300da",
              "on-error": "#ffffff",
              "primary": "#006c92",
              "tertiary-fixed-dim": "#db7cff",
              "secondary": "#c31f29",
              "on-secondary-container": "#940014",
              "on-tertiary": "#ffffff",
              "on-tertiary-fixed-variant": "#600082",
              "surface-tint": "#006c92",
              "inverse-primary": "#00bdfd",
              "surface-container-low": "#fcfaec",
              "surface-container": "#f6f4e5",
              "secondary-fixed": "#ffc3be",
              "error": "#c0262d",
              "surface-container-lowest": "#ffffff",
              "primary-fixed": "#00bdfd",
              "primary-fixed-dim": "#00afea",
              "on-surface": "#383830",
              "inverse-on-surface": "#9e9d92",
              "on-tertiary-container": "#530071"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Plus Jakarta Sans"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 700, 'GRAD' 0, 'opsz' 48;
        }
        .bounce-in {
            animation: bounceIn 0.8s cubic-bezier(0.36, 0, 0.66, -0.56) backwards;
        }
        @keyframes bounceIn {
            0% { transform: scale(0.5); opacity: 0; }
            60% { transform: scale(1.1); opacity: 1; }
            100% { transform: scale(1); }
        }
        .chunky-shadow {
            box-shadow: 0 8px 0 0 rgba(0,0,0,0.1);
        }
        .active-press:active {
            transform: translateY(4px);
            box-shadow: 0 4px 0 0 rgba(0,0,0,0.1);
        }
        .card-lip-primary { box-shadow: 0 8px 0 0 #005f81; }
        .card-lip-secondary { box-shadow: 0 8px 0 0 #940014; }
        .card-lip-tertiary { box-shadow: 0 8px 0 0 #600082; }
        .card-lip-warning { box-shadow: 0 8px 0 0 #b18500; }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface font-body text-on-surface min-h-screen pb-32">
<!-- TopAppBar -->
<header class="bg-[#FFFDF0] dark:bg-slate-900 w-full pt-4 pb-2 px-6">
<div class="flex justify-between items-center w-full max-w-screen-xl mx-auto">
<div class="flex items-center gap-3">
<div class="w-14 h-14 bg-primary-fixed rounded-full flex items-center justify-center overflow-hidden border-4 border-on-primary-fixed-variant transition-transform hover:scale-110 duration-200">
<img alt="Mascot" class="w-10 h-10 object-contain" data-alt="Googly-eyed yellow mascot digit 5 smiling with a colorful party hat on a vibrant blue background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuTI5N9VwkEiSgRmywnyjLaLxCSNUA7KkfdJd1BRXN-pWCeQBZ0RGNXd_6Wsi3QaZBx3K5j-iP3SsCuBn5O7yy_ZUhWb4wZUJoH55MHw43l-7yK0iTX5n4r9Hv-RJ-TdUQCd_VhPVuBMUbutIxuG1bIo-R06Yd8m2ElEv15gLP4fzVrOVo8twyWj7ZElYduFy3DXYbSnn2v6O7eJhoEgYNg1XRtfQYWQnC0jsqtM7kPq5k1jZdiTRnY6NIwCStocTPxy5gTwxpQHt0"/>
</div>
<h1 class="font-['Plus_Jakarta_Sans'] font-black text-2xl tracking-tight text-[#00BFFF] dark:text-sky-400">
                    NumbleFun <span class="text-3xl italic text-[#006C92] dark:text-sky-300">🎉</span>
</h1>
</div>
<button class="material-symbols-outlined text-[#383830] dark:text-slate-300 hover:scale-105 transition-transform duration-200 active:translate-y-1 p-2 bg-surface-container rounded-full">
                settings
            </button>
</div>
</header>
<main class="max-w-screen-xl mx-auto px-6 pt-8">
<!-- Hero Section / Welcome -->
<div class="mb-10 text-center">
<h2 class="font-headline font-black text-4xl md:text-5xl text-on-surface mb-2">Ready to Play?</h2>
<p class="text-on-surface-variant font-bold text-lg">Pick a challenge and earn some stars! ⭐</p>
</div>
<!-- Mode Selection Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
<!-- Closest Number -->
<button class="group relative flex flex-col items-center text-center p-8 bg-primary-container text-on-primary-container rounded-lg card-lip-primary active-press transition-all">
<div class="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">🎯</div>
<h3 class="font-headline font-black text-2xl mb-1">Closest Number</h3>
<p class="font-bold opacity-90">Can you find the nearest one?</p>
</button>
<!-- Double Trouble -->
<button class="group relative flex flex-col items-center text-center p-8 bg-secondary-container text-on-secondary-container rounded-lg card-lip-secondary active-press transition-all">
<div class="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">👯</div>
<h3 class="font-headline font-black text-2xl mb-1">Double Trouble</h3>
<p class="font-bold opacity-90">Two is better than one!</p>
</button>
<!-- Count & Tap -->
<button class="group relative flex flex-col items-center text-center p-8 bg-tertiary-container text-on-tertiary-container rounded-lg card-lip-tertiary active-press transition-all">
<div class="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">🖐️</div>
<h3 class="font-headline font-black text-2xl mb-1">Count &amp; Tap</h3>
<p class="font-bold opacity-90">Count the objects on screen!</p>
</button>
<!-- Easy Math -->
<button class="group relative flex flex-col items-center text-center p-8 bg-[#FFE66D] text-[#5C4D00] rounded-lg card-lip-warning active-press transition-all">
<div class="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">➕</div>
<h3 class="font-headline font-black text-2xl mb-1">Easy Math</h3>
<p class="font-bold opacity-90">Simple additions for fun!</p>
</button>
<!-- Missing Number -->
<button class="group relative flex flex-col items-center text-center p-8 bg-primary-container text-on-primary-container rounded-lg card-lip-primary active-press transition-all">
<div class="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">🕵️‍♂️</div>
<h3 class="font-headline font-black text-2xl mb-1">Missing Number</h3>
<p class="font-bold opacity-90">Find the hidden digit!</p>
</button>
<!-- Number Match -->
<button class="group relative flex flex-col items-center text-center p-8 bg-secondary-container text-on-secondary-container rounded-lg card-lip-secondary active-press transition-all">
<div class="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">🧩</div>
<h3 class="font-headline font-black text-2xl mb-1">Number Match</h3>
<p class="font-bold opacity-90">Pair them up correctly!</p>
</button>
<!-- Challenge Mode (Large Span) -->
<button class="md:col-span-2 group relative flex flex-row items-center justify-between p-8 bg-on-tertiary-fixed text-white rounded-lg shadow-[0_8px_0_0_#1a0026] active-press transition-all overflow-hidden">
<div class="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-tertiary via-transparent to-transparent"></div>
<div class="relative z-10 text-left">
<h3 class="font-headline font-black text-3xl mb-1">Challenge Mode</h3>
<p class="font-bold opacity-80">Are you ready for the big test?</p>
</div>
<div class="relative z-10 text-7xl group-hover:rotate-12 transition-transform">🏆</div>
</button>
</div>
<!-- Character Interactions -->
<div class="flex justify-center items-end gap-4 mt-8 opacity-90">
<div class="w-16 h-16 bg-surface-container-highest rounded-full flex items-center justify-center text-3xl">🐶</div>
<div class="w-20 h-20 bg-primary-container rounded-full flex items-center justify-center text-4xl shadow-inner border-4 border-on-primary-container">😺</div>
<div class="w-16 h-16 bg-surface-container-highest rounded-full flex items-center justify-center text-3xl">🐸</div>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-safe h-24 bg-[#FFFDF0] dark:bg-slate-900 shadow-[0_-8px_0_0_rgba(0,0,0,0.05)] border-t-4 border-[#FCFAEC] dark:border-slate-800 rounded-t-[40px]">
<!-- Play (Active) -->
<a class="flex flex-col items-center justify-center bg-[#00BFFF] text-white rounded-full px-8 py-3 mb-2 scale-110 shadow-[0_4px_0_0_#006C92] transition-all duration-100 active:translate-y-1 active:shadow-none" href="#">
<span class="material-symbols-outlined text-2xl" data-icon="videogame_asset">videogame_asset</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Play</span>
</a>
<!-- Awards -->
<a class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full transition-all duration-100 active:translate-y-1" href="#">
<span class="material-symbols-outlined text-2xl" data-icon="military_tech">military_tech</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Awards</span>
</a>
<!-- Help -->
<a class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full transition-all duration-100 active:translate-y-1" href="#">
<span class="material-symbols-outlined text-2xl" data-icon="help_center">help_center</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Help</span>
</a>
</nav>
</body></html>

<!-- Game: Easy Math (Vibrant) -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "primary-container": "#00bdfd",
              "on-tertiary-fixed": "#2d003f",
              "inverse-surface": "#0e0f08",
              "on-surface-variant": "#65655b",
              "surface": "#fffdf0",
              "outline": "#818176",
              "error-dim": "#9f0519",
              "surface-bright": "#fffdf0",
              "surface-container-highest": "#eae9d8",
              "primary-dim": "#005f81",
              "background": "#fffdf0",
              "on-primary-fixed-variant": "#003e56",
              "secondary-container": "#ffc3be",
              "on-background": "#383830",
              "secondary-dim": "#b10e1e",
              "surface-container-high": "#f0efdf",
              "tertiary-dim": "#9000c1",
              "surface-variant": "#eae9d8",
              "tertiary-container": "#e291ff",
              "on-secondary-fixed": "#70000d",
              "error-container": "#fb5151",
              "outline-variant": "#bbbaae",
              "secondary-fixed-dim": "#ffafaa",
              "tertiary-fixed": "#e291ff",
              "on-error-container": "#570008",
              "on-primary-container": "#003549",
              "on-primary": "#ffffff",
              "surface-dim": "#e4e3d2",
              "on-secondary": "#ffffff",
              "on-secondary-fixed-variant": "#a60018",
              "on-primary-fixed": "#001a27",
              "tertiary": "#a300da",
              "on-error": "#ffffff",
              "primary": "#006c92",
              "tertiary-fixed-dim": "#db7cff",
              "secondary": "#c31f29",
              "on-secondary-container": "#940014",
              "on-tertiary": "#ffffff",
              "on-tertiary-fixed-variant": "#600082",
              "surface-tint": "#006c92",
              "inverse-primary": "#00bdfd",
              "surface-container-low": "#fcfaec",
              "surface-container": "#f6f4e5",
              "secondary-fixed": "#ffc3be",
              "error": "#c0262d",
              "surface-container-lowest": "#ffffff",
              "primary-fixed": "#00bdfd",
              "primary-fixed-dim": "#00afea",
              "on-surface": "#383830",
              "inverse-on-surface": "#9e9d92",
              "on-tertiary-container": "#530071"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Plus Jakarta Sans"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bounce-in {
            animation: bounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes bounceIn {
            0% { transform: scale(0.3); opacity: 0; }
            50% { transform: scale(1.05); opacity: 1; }
            70% { transform: scale(0.9); }
            100% { transform: scale(1); }
        }
        .wobble-slow {
            animation: wobble 2s infinite ease-in-out;
        }
        @keyframes wobble {
            0%, 100% { transform: rotate(-2deg) translateY(0); }
            50% { transform: rotate(2deg) translateY(-5px); }
        }
        .btn-3d-red {
            box-shadow: 0 6px 0 0 #940014;
        }
        .btn-3d-red:active {
            box-shadow: 0 0px 0 0 #940014;
            transform: translateY(6px);
        }
        .btn-3d-blue {
            box-shadow: 0 6px 0 0 #005f81;
        }
        .btn-3d-blue:active {
            box-shadow: 0 0px 0 0 #005f81;
            transform: translateY(6px);
        }
        .btn-3d-yellow {
            box-shadow: 0 6px 0 0 #b5a300;
        }
        .btn-3d-yellow:active {
            box-shadow: 0 0px 0 0 #b5a300;
            transform: translateY(6px);
        }
        .btn-3d-purple {
            box-shadow: 0 6px 0 0 #600082;
        }
        .btn-3d-purple:active {
            box-shadow: 0 0px 0 0 #600082;
            transform: translateY(6px);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col overflow-x-hidden">
<!-- Top Navigation Anchor -->
<header class="bg-[#FFFDF0] dark:bg-slate-900 w-full pt-4 pb-2 px-6 flex justify-between items-center w-full max-w-screen-xl mx-auto">
<div class="flex items-center gap-3">
<div class="w-12 h-12 bg-primary-container rounded-full overflow-hidden flex items-center justify-center border-4 border-white shadow-sm">
<img alt="Mascot" class="w-10 h-10 object-contain" data-alt="Googly-eyed yellow mascot smiling with bright cartoonish features and a friendly expression" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKbcWwwGLQBFLCIyYTAhZL8SdO31L6PB6y0HhpJubXVtj51RaFoEUHMg6gPXQVJifOMCLCh_NEsK86gujpQbP9wNNW9qZ6hn0-ca30-lNmGuusurbHaElFaOFKX0cCtDzS4VehoGV61oNvVRxYXZwU8_cEgSzlICnCh_nYyoRaA2OUfYUGU25po5YujxD4kQKxJmCC9u3kD1wrViP_hR5iDGULXv5xxB7gGCGjJ7VaWRrxQz4cmb0sLJoJCGPjEbQRQznQPI7O5yn-"/>
</div>
<h1 class="font-['Plus_Jakarta_Sans'] font-black text-[#006C92] dark:text-sky-300 text-3xl italic tracking-tight">NumbleFun</h1>
</div>
<button class="w-12 h-12 flex items-center justify-center text-[#383830] dark:text-slate-300 hover:scale-105 transition-transform duration-200 active:translate-y-1">
<span class="material-symbols-outlined text-3xl" data-icon="settings">settings</span>
</button>
</header>
<main class="flex-1 flex flex-col items-center px-6 max-w-2xl mx-auto w-full pb-32">
<!-- Progress Bar Section -->
<div class="w-full py-6 flex flex-col gap-2">
<div class="flex justify-between items-center px-2 mb-1">
<span class="font-black text-secondary uppercase tracking-widest text-sm">LEVEL 03</span>
<span class="font-black text-on-surface-variant text-sm">75% DONE</span>
</div>
<div class="h-8 w-full bg-surface-container-highest rounded-full overflow-hidden border-4 border-surface-container-highest relative">
<div class="h-full bg-secondary rounded-full transition-all duration-1000 ease-out flex items-center justify-end px-2" style="width: 75%;">
<div class="w-3 h-3 bg-white/40 rounded-full"></div>
</div>
</div>
</div>
<!-- Question Card -->
<div class="w-full mt-4 bg-surface-container-low rounded-xl p-8 relative overflow-hidden flex flex-col items-center justify-center shadow-[0_12px_0_0_#eae9d8]">
<div class="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
<div class="absolute -bottom-10 -left-10 w-40 h-40 bg-tertiary/5 rounded-full blur-3xl"></div>
<div class="flex items-center justify-center gap-6 mb-4">
<div class="text-7xl md:text-9xl font-black text-primary-container wobble-slow drop-shadow-[0_4px_0_#003549]">3</div>
<div class="text-5xl md:text-7xl font-black text-on-surface-variant">+</div>
<div class="text-7xl md:text-9xl font-black text-secondary wobble-slow drop-shadow-[0_4px_0_#940014]" style="animation-delay: 0.2s;">5</div>
<div class="text-5xl md:text-7xl font-black text-on-surface-variant">=</div>
<div class="w-24 h-24 md:w-32 md:h-32 bg-white rounded-2xl border-4 border-dashed border-outline-variant flex items-center justify-center">
<span class="text-6xl md:text-8xl font-black text-outline-variant">?</span>
</div>
</div>
<p class="text-on-surface-variant font-bold text-lg tracking-wide uppercase mt-4">Tap the right answer!</p>
</div>
<!-- Feedback Overlay (Initially Hidden/Invisible) -->
<div class="mt-8 flex flex-col items-center gap-2 opacity-0 -translate-y-4 pointer-events-none group-[.is-correct]:opacity-100 group-[.is-correct]:translate-y-0 transition-all duration-500">
<div class="flex gap-2">
<span class="text-4xl">🎉</span>
<h2 class="text-4xl font-black text-primary italic tracking-tight uppercase">AMAZING!</h2>
<span class="text-4xl">✨</span>
</div>
</div>
<!-- Answer Grid -->
<div class="grid grid-cols-2 gap-6 w-full mt-10">
<!-- Choice 1 -->
<button class="group h-32 md:h-40 bg-[#FFD700] rounded-lg flex flex-col items-center justify-center btn-3d-yellow transition-all hover:scale-[1.02] active:scale-95">
<span class="text-5xl md:text-6xl font-black text-[#5C5300]">6</span>
</button>
<!-- Choice 2 (Correct) -->
<button class="group h-32 md:h-40 bg-primary-container rounded-lg flex flex-col items-center justify-center btn-3d-blue transition-all hover:scale-[1.02] active:scale-95">
<span class="text-5xl md:text-6xl font-black text-on-primary-container">8</span>
<div class="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-focus:opacity-100 bounce-in shadow-lg border-4 border-primary-container">
<span class="material-symbols-outlined text-primary font-bold">check</span>
</div>
</button>
<!-- Choice 3 -->
<button class="group h-32 md:h-40 bg-secondary-container rounded-lg flex flex-col items-center justify-center btn-3d-red transition-all hover:scale-[1.02] active:scale-95">
<span class="text-5xl md:text-6xl font-black text-on-secondary-container">7</span>
</button>
<!-- Choice 4 -->
<button class="group h-32 md:h-40 bg-tertiary-container rounded-lg flex flex-col items-center justify-center btn-3d-purple transition-all hover:scale-[1.02] active:scale-95">
<span class="text-5xl md:text-6xl font-black text-on-tertiary-container">9</span>
</button>
</div>
<!-- Interactive Hint -->
<button class="mt-12 flex items-center gap-3 bg-white px-8 py-4 rounded-full shadow-sm hover:shadow-md transition-all active:scale-95 border-2 border-surface-container-high">
<span class="material-symbols-outlined text-tertiary text-3xl" data-icon="lightbulb" style="font-variation-settings: 'FILL' 1;">lightbulb</span>
<span class="font-black text-on-surface-variant uppercase tracking-widest text-sm">Need a hint?</span>
</button>
</main>
<!-- Navigation Shell -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-safe h-24 bg-[#FFFDF0] dark:bg-slate-900 rounded-t-[40px] border-t-4 border-[#FCFAEC] dark:border-slate-800 shadow-[0_-8px_0_0_rgba(0,0,0,0.05)]">
<a class="flex flex-col items-center justify-center bg-[#00BFFF] text-white rounded-full px-8 py-3 mb-2 scale-110 shadow-[0_4px_0_0_#006C92] transition-all duration-100" href="#">
<span class="material-symbols-outlined text-3xl mb-0.5" data-icon="videogame_asset">videogame_asset</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm uppercase tracking-tight">Play</span>
</a>
<a class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full transition-all duration-100 active:translate-y-1" href="#">
<span class="material-symbols-outlined text-3xl mb-0.5" data-icon="military_tech">military_tech</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm uppercase tracking-tight">Awards</span>
</a>
<a class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full transition-all duration-100 active:translate-y-1" href="#">
<span class="material-symbols-outlined text-3xl mb-0.5" data-icon="help_center">help_center</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm uppercase tracking-tight">Help</span>
</a>
</nav>
<!-- Background Elements for Playfulness -->
<div class="fixed top-20 -left-10 w-40 h-40 bg-secondary-container/20 rounded-full -z-10 blur-2xl"></div>
<div class="fixed bottom-40 -right-20 w-64 h-64 bg-primary-container/20 rounded-full -z-10 blur-3xl"></div>
<div class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-[0.03] -z-20 overflow-hidden">
<img alt="pattern" class="w-full h-full object-cover" data-alt="Seamless vector pattern of soft pastel colored numbers and mathematical symbols scattered across a clean cream background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgD_62xzTlip30Ja50vBO__VQNI6Ufwji0C0FBTs-dQ1vNTHgc89cEUGNWfCw_N54RIt4HlizKQaEILfzydbPvTUHmtOJkQp1yU6qxB6Xms3_Vs620xg4JLrV18KfO1izLyPaJZadNEN9-lXRZkhnXLoefeKkc4YHalB7tRawrV06QeP62yRSvp9kc_LS70kgVkZJ7B8737Xg5LTOVjtrbrUw4SVpFLc33YIMYRIpGMRCrRQxftq4mGTvYyg7BOF2lVNGo2fm_wteJ"/>
</div>
</body></html>

<!-- Game: Closest Number (Vibrant) -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>NumbleFun - Closest Number</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "primary-container": "#00bdfd",
              "on-tertiary-fixed": "#2d003f",
              "inverse-surface": "#0e0f08",
              "on-surface-variant": "#65655b",
              "surface": "#fffdf0",
              "outline": "#818176",
              "error-dim": "#9f0519",
              "surface-bright": "#fffdf0",
              "surface-container-highest": "#eae9d8",
              "primary-dim": "#005f81",
              "background": "#fffdf0",
              "on-primary-fixed-variant": "#003e56",
              "secondary-container": "#ffc3be",
              "on-background": "#383830",
              "secondary-dim": "#b10e1e",
              "surface-container-high": "#f0efdf",
              "tertiary-dim": "#9000c1",
              "surface-variant": "#eae9d8",
              "tertiary-container": "#e291ff",
              "on-secondary-fixed": "#70000d",
              "error-container": "#fb5151",
              "outline-variant": "#bbbaae",
              "secondary-fixed-dim": "#ffafaa",
              "tertiary-fixed": "#e291ff",
              "on-error-container": "#570008",
              "on-primary-container": "#003549",
              "on-primary": "#ffffff",
              "surface-dim": "#e4e3d2",
              "on-secondary": "#ffffff",
              "on-secondary-fixed-variant": "#a60018",
              "on-primary-fixed": "#001a27",
              "tertiary": "#a300da",
              "on-error": "#ffffff",
              "primary": "#006c92",
              "tertiary-fixed-dim": "#db7cff",
              "secondary": "#c31f29",
              "on-secondary-container": "#940014",
              "on-tertiary": "#ffffff",
              "on-tertiary-fixed-variant": "#600082",
              "surface-tint": "#006c92",
              "inverse-primary": "#00bdfd",
              "surface-container-low": "#fcfaec",
              "surface-container": "#f6f4e5",
              "secondary-fixed": "#ffc3be",
              "error": "#c0262d",
              "surface-container-lowest": "#ffffff",
              "primary-fixed": "#00bdfd",
              "primary-fixed-dim": "#00afea",
              "on-surface": "#383830",
              "inverse-on-surface": "#9e9d92",
              "on-tertiary-container": "#530071"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Plus Jakarta Sans"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      }
      .star-fill {
        font-variation-settings: 'FILL' 1;
      }
      .bouncy-btn:active {
        transform: translateY(4px);
      }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface font-body text-on-surface min-h-screen flex flex-col overflow-x-hidden">
<!-- TopAppBar -->
<header class="bg-[#FFFDF0] dark:bg-slate-900 w-full pt-4 pb-2 px-6 flex justify-between items-center w-full max-w-screen-xl mx-auto">
<div class="flex items-center gap-3">
<div class="w-12 h-12 bg-primary-container rounded-full overflow-hidden border-4 border-white shadow-sm flex items-center justify-center">
<img alt="Googly-eyed yellow mascot smiling" data-alt="Cute 3D yellow monster mascot with big googly eyes and a wide happy smile, toy-like plastic texture, bright lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANYtleQQUyDloKy1iy2kDjbArKDNGJhxg6CGyoGU5e3N2Zi_hJA3EI0HzNdPVpvB5cuLpRu1qD6x4Rimd60UDXkvC4VsKUzz0j8DXnmMnj7tD1Az-HSk8mbrrjq5Zif5KHFlWUEKo0wLQixLqAe2er9wLvYPivCHV9neh8FXix_IBha70MQM-ns--GNg87qjstHYLv6DLSb8VaV4iQUIOVKt_fWFWX_AwRyEot_pd5jnYK5s_5bvPXMa_606BRRd5_VrPfqC1RSQFT"/>
</div>
<h1 class="text-[#006C92] dark:text-sky-300 font-black text-3xl italic tracking-tight font-headline">NumbleFun</h1>
</div>
<button class="text-[#383830] dark:text-slate-300 hover:scale-105 transition-transform duration-200 active:translate-y-1">
<span class="material-symbols-outlined text-4xl" data-icon="settings">settings</span>
</button>
</header>
<main class="flex-grow flex flex-col items-center px-6 py-4 max-w-xl mx-auto w-full">
<!-- Reward Stars Row -->
<div class="flex justify-center gap-4 mb-8">
<span class="material-symbols-outlined text-6xl text-[#FFD700] star-fill drop-shadow-[0_4px_0_#B8860B]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-7xl text-[#FFD700] star-fill drop-shadow-[0_4px_0_#B8860B]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-6xl text-[#FFD700] star-fill drop-shadow-[0_4px_0_#B8860B]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<!-- Question Card -->
<div class="w-full bg-white rounded-lg p-8 mb-8 shadow-[0_12px_0_0_#EAE9D8] relative overflow-hidden flex flex-col items-center text-center border-b-8 border-surface-container-highest">
<div class="absolute -top-4 -right-4 opacity-10">
<span class="material-symbols-outlined text-9xl" data-icon="search">search</span>
</div>
<h2 class="text-on-surface-variant font-bold text-xl mb-4 tracking-wide">GUESS THE NEIGHBOR!</h2>
<div class="flex flex-col items-center gap-4">
<div class="relative">
<span class="material-symbols-outlined text-6xl text-primary absolute -left-12 top-0 rotate-12" data-icon="travel_explore">travel_explore</span>
<p class="text-4xl md:text-5xl font-black text-on-surface leading-tight">Which number is closest to <span class="text-primary-container bg-primary-container/10 px-4 rounded-xl">47</span>?</p>
</div>
</div>
</div>
<!-- Answer Grid -->
<div class="grid grid-cols-2 gap-6 w-full mb-12">
<!-- Option 1: Neon Red -->
<button class="bouncy-btn group relative aspect-square bg-[#FF4D4D] rounded-lg shadow-[0_8px_0_0_#C31F29] flex items-center justify-center transition-all">
<span class="text-6xl md:text-7xl font-black text-white">40</span>
<div class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 rounded-lg transition-opacity"></div>
</button>
<!-- Option 2: Vivid Blue -->
<button class="bouncy-btn group relative aspect-square bg-[#00BFFF] rounded-lg shadow-[0_8px_0_0_#006C92] flex items-center justify-center transition-all">
<span class="text-6xl md:text-7xl font-black text-white">50</span>
<div class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 rounded-lg transition-opacity"></div>
</button>
<!-- Option 3: Bright Green -->
<button class="bouncy-btn group relative aspect-square bg-[#00E676] rounded-lg shadow-[0_8px_0_0_#00A859] flex items-center justify-center transition-all">
<span class="text-6xl md:text-7xl font-black text-white">10</span>
<div class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 rounded-lg transition-opacity"></div>
</button>
<!-- Option 4: Bright Yellow -->
<button class="bouncy-btn group relative aspect-square bg-[#FFEA00] rounded-lg shadow-[0_8px_0_0_#F57F17] flex items-center justify-center transition-all">
<span class="text-6xl md:text-7xl font-black text-[#383830]">90</span>
<div class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 rounded-lg transition-opacity"></div>
</button>
</div>
<!-- Score Counter -->
<div class="w-full max-w-xs bg-surface-container-high rounded-full py-3 px-6 flex items-center justify-between shadow-inner mb-24">
<div class="flex items-center gap-3">
<div class="bg-[#FFD700] w-10 h-10 rounded-full flex items-center justify-center border-2 border-white">
<span class="material-symbols-outlined text-white star-fill text-2xl" data-icon="stars" style="font-variation-settings: 'FILL' 1;">stars</span>
</div>
<span class="font-black text-xl text-on-surface">SCORE</span>
</div>
<span class="text-3xl font-black text-primary">1,250</span>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-safe h-24 bg-[#FFFDF0] dark:bg-slate-900 rounded-t-[40px] border-t-4 border-[#FCFAEC] dark:border-slate-800 shadow-[0_-8px_0_0_rgba(0,0,0,0.05)]">
<!-- Play Tab (Active) -->
<a class="flex flex-col items-center justify-center bg-[#00BFFF] text-white rounded-full px-8 py-3 mb-2 scale-110 shadow-[0_4px_0_0_#006C92] transition-all duration-100 active:translate-y-1 active:shadow-none" href="#">
<span class="material-symbols-outlined text-2xl" data-icon="videogame_asset">videogame_asset</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Play</span>
</a>
<!-- Awards Tab -->
<a class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full transition-all duration-100 active:translate-y-1" href="#">
<span class="material-symbols-outlined text-2xl" data-icon="military_tech">military_tech</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Awards</span>
</a>
<!-- Help Tab -->
<a class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-400 px-6 py-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full transition-all duration-100 active:translate-y-1" href="#">
<span class="material-symbols-outlined text-2xl" data-icon="help_center">help_center</span>
<span class="font-['Plus_Jakarta_Sans'] font-bold text-sm">Help</span>
</a>
</nav>
</body></html>

<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "on-tertiary": "#ffffff",
              "surface-container-highest": "#eae9d8",
              "secondary-dim": "#b10e1e",
              "surface-dim": "#e4e3d2",
              "primary-dim": "#005f81",
              "surface-container": "#f6f4e5",
              "on-error-container": "#570008",
              "primary-fixed": "#00bdfd",
              "on-surface": "#383830",
              "primary": "#006c92",
              "on-secondary-fixed": "#70000d",
              "on-surface-variant": "#65655b",
              "surface-container-low": "#fcfaec",
              "secondary": "#c31f29",
              "tertiary": "#a300da",
              "primary-fixed-dim": "#00afea",
              "error-dim": "#9f0519",
              "on-tertiary-fixed": "#2d003f",
              "on-tertiary-container": "#530071",
              "secondary-container": "#ffc3be",
              "on-error": "#ffffff",
              "tertiary-fixed-dim": "#db7cff",
              "tertiary-fixed": "#e291ff",
              "on-primary-fixed": "#001a27",
              "surface-bright": "#fffdf0",
              "primary-container": "#00bdfd",
              "on-background": "#383830",
              "secondary-fixed": "#ffc3be",
              "on-secondary": "#ffffff",
              "error": "#c0262d",
              "surface-variant": "#eae9d8",
              "on-secondary-fixed-variant": "#a60018",
              "inverse-primary": "#00bdfd",
              "surface": "#fffdf0",
              "outline-variant": "#bbbaae",
              "error-container": "#fb5151",
              "secondary-fixed-dim": "#ffafaa",
              "outline": "#818176",
              "tertiary-dim": "#9000c1",
              "on-primary-fixed-variant": "#003e56",
              "background": "#fffdf0",
              "on-primary": "#ffffff",
              "inverse-surface": "#0e0f08",
              "on-tertiary-fixed-variant": "#600082",
              "inverse-on-surface": "#9e9d92",
              "surface-tint": "#006c92",
              "on-primary-container": "#003549",
              "surface-container-lowest": "#ffffff",
              "on-secondary-container": "#940014",
              "surface-container-high": "#f0efdf",
              "tertiary-container": "#e291ff"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Plus Jakarta Sans"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bouncy-path {
            stroke-dasharray: 20;
            animation: dash 5s linear infinite;
        }
        .level-node-active {
            filter: drop-shadow(0 4px 0 #006C92);
        }
        .level-node-locked {
            filter: drop-shadow(0 4px 0 #818176);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface font-body text-on-surface antialiased overflow-x-hidden">
<!-- TopAppBar -->
<header class="w-full top-0 sticky z-50 bg-[#FFFDF0] dark:bg-slate-900 shadow-[0_6px_0_0_rgba(0,0,0,0.05)]">
<div class="flex justify-between items-center px-6 py-4 w-full max-w-none">
<div class="flex items-center gap-4">
<button class="text-[#00BFFF] dark:text-sky-400 active:translate-y-1 transition-all duration-150 hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-3xl" data-icon="settings">settings</span>
</button>
<h1 class="font-plus-jakarta-sans font-extrabold tracking-tight text-[#006C92] dark:text-sky-300 italic text-2xl">NumbleFun</h1>
</div>
<div class="flex items-center gap-3">
<div class="bg-surface-container rounded-full px-4 py-1 flex items-center gap-2 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]">
<span class="material-symbols-outlined text-tertiary" data-icon="stars" style="font-variation-settings: 'FILL' 1;">stars</span>
<span class="font-bold text-on-surface">1,240</span>
</div>
<div class="w-10 h-10 rounded-full border-4 border-primary-container overflow-hidden">
<img alt="Kid Avatar" data-alt="cute stylized 3D avatar of a smiling young boy with messy hair and a blue shirt on a soft yellow background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXEMYVC8qYTFaLL1C6KfTW4_jH9iOjlrznz2vBEVzEnNEfW5G-zY58dbsXeHaGwxTQEPrVvs1LvLsd6nuvAjTGqw3f3WrNmcssVUuu3YEJVKvaADlqrUf-ym3SlhzWzJm8KHzS8qxAgqeKGamTCSw1TE4v-m2MvJpVhOjJ_YskPwaptQl3F3NBT-ZasUP-Xi9D1H4kF0XDcXyr3KQ4U-GVqVdbweGBYYbpo4np4cbEsbJ60MDVDhypJlS4hPfVstY-ApfKdLISk9XC"/>
</div>
</div>
</div>
</header>
<!-- Main Content Canvas -->
<main class="min-h-screen pb-32 pt-8 relative overflow-hidden">
<!-- Animated Background Elements -->
<div class="absolute top-10 left-[-5%] w-40 h-24 bg-white rounded-full opacity-60 blur-xl"></div>
<div class="absolute top-40 right-[-10%] w-64 h-32 bg-white rounded-full opacity-40 blur-2xl"></div>
<div class="absolute bottom-20 left-[10%] w-56 h-32 bg-white rounded-full opacity-50 blur-3xl"></div>
<!-- Section Title -->
<div class="text-center px-6 mb-12 relative z-10">
<h2 class="text-3xl font-black text-on-surface tracking-tight mb-2">Closest Number Map</h2>
<p class="text-on-surface-variant font-bold">Follow the path to master numbers!</p>
</div>
<!-- Level Map Container -->
<div class="relative max-w-md mx-auto px-4">
<!-- Winding Path SVG (Conceptual visualization) -->
<svg class="absolute top-0 left-0 w-full h-full -z-10 opacity-20" fill="none" viewbox="0 0 400 1500" xmlns="http://www.w3.org/2000/svg">
<path class="bouncy-path" d="M200 50 C 350 150, 50 350, 200 450 C 350 550, 50 750, 200 850 C 350 950, 50 1150, 200 1250" stroke="#00BFFF" stroke-linecap="round" stroke-width="20"></path>
</svg>
<!-- Level Nodes -->
<div class="flex flex-col gap-24 items-center">
<!-- Level 1: Unlocked -->
<div class="relative group active:translate-y-1 transition-all duration-150">
<div class="w-24 h-24 rounded-full bg-primary-container flex items-center justify-center border-b-[6px] border-[#006C92] shadow-xl hover:scale-110 transition-transform cursor-pointer">
<span class="text-4xl font-black text-white">1</span>
</div>
<!-- Stars indicator -->
<div class="absolute -top-4 -right-2 flex gap-1">
<span class="material-symbols-outlined text-yellow-400 text-2xl" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-yellow-400 text-2xl" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-yellow-400 text-2xl" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
</div>
<!-- Level 2: Locked -->
<div class="relative ml-32">
<div class="w-20 h-20 rounded-full bg-surface-container-highest flex items-center justify-center border-b-[6px] border-outline-variant opacity-80">
<span class="material-symbols-outlined text-outline text-3xl" data-icon="lock" style="font-variation-settings: 'FILL' 1;">lock</span>
</div>
<span class="absolute -bottom-8 left-1/2 -translate-x-1/2 font-black text-outline opacity-50">2</span>
</div>
<!-- Level 3: Locked -->
<div class="relative mr-40">
<div class="w-20 h-20 rounded-full bg-surface-container-highest flex items-center justify-center border-b-[6px] border-outline-variant opacity-80">
<span class="material-symbols-outlined text-outline text-3xl" data-icon="lock" style="font-variation-settings: 'FILL' 1;">lock</span>
</div>
<span class="absolute -bottom-8 left-1/2 -translate-x-1/2 font-black text-outline opacity-50">3</span>
</div>
<!-- Level 4: Locked -->
<div class="relative ml-24">
<div class="w-20 h-20 rounded-full bg-surface-container-highest flex items-center justify-center border-b-[6px] border-outline-variant opacity-80">
<span class="material-symbols-outlined text-outline text-3xl" data-icon="lock" style="font-variation-settings: 'FILL' 1;">lock</span>
</div>
<span class="absolute -bottom-8 left-1/2 -translate-x-1/2 font-black text-outline opacity-50">4</span>
</div>
<!-- Level 5: Locked (Special Milestone Look) -->
<div class="relative mr-8">
<div class="w-24 h-24 rounded-full bg-surface-container-highest flex items-center justify-center border-b-[6px] border-outline-variant opacity-80 border-dashed border-4">
<span class="material-symbols-outlined text-outline text-4xl" data-icon="emoji_events">emoji_events</span>
</div>
<span class="absolute -bottom-8 left-1/2 -translate-x-1/2 font-black text-outline opacity-50">5</span>
</div>
<!-- Level 6-10 Hidden/Indicative -->
<div class="relative ml-48">
<div class="w-20 h-20 rounded-full bg-surface-container-highest flex items-center justify-center border-b-[6px] border-outline-variant opacity-80">
<span class="material-symbols-outlined text-outline text-3xl" data-icon="lock" style="font-variation-settings: 'FILL' 1;">lock</span>
</div>
</div>
<div class="relative mr-32">
<div class="w-20 h-20 rounded-full bg-surface-container-highest flex items-center justify-center border-b-[6px] border-outline-variant opacity-80">
<span class="material-symbols-outlined text-outline text-3xl" data-icon="lock" style="font-variation-settings: 'FILL' 1;">lock</span>
</div>
</div>
<!-- Decorative elements along the path -->
<div class="absolute top-[15%] left-[10%] -rotate-12 w-16 h-16 bg-tertiary/10 rounded-xl flex items-center justify-center">
<span class="material-symbols-outlined text-tertiary text-4xl" data-icon="cloud">cloud</span>
</div>
<div class="absolute top-[45%] right-[5%] rotate-12 w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center">
<span class="material-symbols-outlined text-secondary text-5xl" data-icon="rocket_launch">rocket_launch</span>
</div>
<div class="absolute top-[75%] left-[5%] -rotate-6 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
<span class="material-symbols-outlined text-primary text-4xl" data-icon="pets">pets</span>
</div>
</div>
</div>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-[#FFFDF0] dark:bg-slate-900 rounded-t-[40px] border-t-4 border-[#FCFAEC] dark:border-slate-800 shadow-[0_-8px_40px_rgba(56,56,48,0.08)]">
<!-- Play Tab (Active) -->
<a class="flex flex-col items-center justify-center bg-[#00BFFF] text-white rounded-full px-6 py-2 shadow-[0_4px_0_0_#006C92] translate-y-[-4px] active:translate-y-0 transition-all duration-100 ease-out" href="#">
<span class="material-symbols-outlined text-2xl" data-icon="sports_esports" style="font-variation-settings: 'FILL' 1;">sports_esports</span>
<span class="font-plus-jakarta-sans font-bold text-sm">Play</span>
</a>
<!-- Awards Tab -->
<a class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-300 p-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full active:translate-y-1 transition-all" href="#">
<span class="material-symbols-outlined text-2xl" data-icon="emoji_events">emoji_events</span>
<span class="font-plus-jakarta-sans font-bold text-sm">Awards</span>
</a>
<!-- Help Tab -->
<a class="flex flex-col items-center justify-center text-[#383830] dark:text-slate-300 p-2 hover:bg-[#FCFAEC] dark:hover:bg-slate-800 rounded-full active:translate-y-1 transition-all" href="#">
<span class="material-symbols-outlined text-2xl" data-icon="help">help</span>
<span class="font-plus-jakarta-sans font-bold text-sm">Help</span>
</a>
</nav>
<!-- Floating Decoration -->
<div class="fixed bottom-28 right-6 pointer-events-none">
<div class="bg-primary-container text-white p-4 rounded-full shadow-lg transform rotate-12 flex flex-col items-center">
<span class="font-black text-xs uppercase tracking-widest">Next</span>
<span class="font-black text-2xl">LVL 2</span>
</div>
</div>
</body></html>