(function () {
  var PLUGIN_ID = "acode.theme.terracota_costera_y_anil";
  var STYLE_ID = "acode-theme-style-terracota-costera-y-anil";
  var EDITOR_THEME_ID = "acode_theme_terracota_costera_y_anil";
  var TERMINAL_THEME_ID = "acode_term_terracota_costera_y_anil";
  var THEME_NAME = "Terracota Costera y Añil";
  var THEME_TYPE = "light";
  var THEME_VERSION = "free";
  var THEME_CSS = ":root{--primary-color: #fbf8f5;--darkened-primary-color: #f4ede4;--secondary-color: #fbf8f5;--primary-text-color: #2c2825;--secondary-text-color: #8c8279;--active-color: #1e40af;--active-icon-color: #1e40af;--link-text-color: #1e40af;--error-text-color: #dc2626;--popup-background-color: #fbf8f5;--popup-text-color: #2c2825;--popup-active-color: #e5dcd0;--popup-border-color: #e5dcd0;--button-background-color: #1e40af;--button-text-color: #ffffff;--button-active-color: #1d4ed8;--scrollbar-color: #d1c7bc;--border-color: #e5dcd0;--box-shadow-color: rgba(44, 40, 37, 0.12);}#root > header, #root > .header, .app-header{background: #fbf8f5 !important;color: #2c2825 !important;min-height: 46px !important;border-bottom: 1px solid #e5dcd0 !important;box-shadow: none !important;}#root > header .title, #root > .header .title{color: #2c2825 !important;}#root > header .sub-title, #root > .header .sub-title{color: #8c8279 !important;}#root > header .icon, #root > .header .icon{color: #1e40af !important;}#root > header .icon[attr-action=\"toggle-sidebar\"], :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu), #sidebar-toggler{background-color: transparent !important;color: #1e40af !important;box-sizing: border-box !important;width: 34px !important;height: 34px !important;min-width: 34px !important;min-height: 34px !important;padding: 4px !important;margin-inline: 8px !important;border-radius: 10px !important;border: 2px solid #1e40af !important;backdrop-filter: blur(14px) !important;opacity: 1 !important;box-shadow: 0 2px 4px rgba(30, 64, 175, 0.45) !important;display: inline-flex !important;align-items: center !important;justify-content: center !important;transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease, transform 200ms ease, opacity 200ms ease !important;--ac-tg-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23000' stroke-width='1.65' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='2' y='2.5' width='12' height='11' rx='2'/%3E%3Cpath d='M6 2.5v11'/%3E%3C/svg%3E\");font-size: 0 !important;line-height: 0 !important;background-image: none !important;}#root > header .icon[attr-action=\"toggle-sidebar\"]::before, :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu)::before, #sidebar-toggler::before{color: #1e40af !important;font-size: 16px !important;transition: transform 200ms ease, color 200ms ease, background-color 200ms ease !important;content: \"\" !important;position: static !important;display: inline-block !important;flex-shrink: 0 !important;width: 16px !important;height: 16px !important;margin: 0 !important;padding: 0 !important;font-size: 0 !important;line-height: 0 !important;background-image: none !important;background-color: #1e40af !important;-webkit-mask-image: var(--ac-tg-icon) !important;mask-image: var(--ac-tg-icon) !important;-webkit-mask-position: center !important;mask-position: center !important;-webkit-mask-repeat: no-repeat !important;mask-repeat: no-repeat !important;-webkit-mask-size: contain !important;mask-size: contain !important;pointer-events: none !important;}#root > header .icon[attr-action=\"toggle-sidebar\"]:is(:active,.active,[aria-expanded=\"true\"]), :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu):is(:active,.active,[aria-expanded=\"true\"]), #sidebar-toggler:is(:active,.active,[aria-expanded=\"true\"]), body:has(#sidebar.show) #root > header .icon[attr-action=\"toggle-sidebar\"], body:has(#sidebar.show) :is(:is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu),#sidebar-toggler){background-color: #e5dcd0 !important;color: #1e40af !important;opacity: 1 !important;border-color: #1e40af !important;transform: scale(0.92) !important;--ac-tg-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23000' stroke-width='1.65' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='2' y='2.5' width='12' height='11' rx='2'/%3E%3Cpath d='M6 2.5v11'/%3E%3Cpath d='M10.5 6.5L8.5 8l2 1.5'/%3E%3C/svg%3E\");}#root > header .icon[attr-action=\"toggle-sidebar\"]:is(:active,.active,[aria-expanded=\"true\"])::before, :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu):is(:active,.active,[aria-expanded=\"true\"])::before, #sidebar-toggler:is(:active,.active,[aria-expanded=\"true\"])::before, body:has(#sidebar.show) #root > header .icon[attr-action=\"toggle-sidebar\"]::before, body:has(#sidebar.show) :is(:is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu),#sidebar-toggler)::before{color: #1e40af !important;background-color: #1e40af !important;}#root > header .icon[attr-action=\"toggle-sidebar\"] > :is(svg,i,img,.icon), :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu) > :is(svg,i,img,.icon), #sidebar-toggler > :is(svg,i,img,.icon){display: none !important;}.open-file-list, #open-file-list{background: #f4ede4 !important;border-bottom: 1px solid #e5dcd0 !important;min-height: 46px !important;box-shadow: none !important;}.open-file-list .tile, #open-file-list .tile{height: 38px !important;min-height: 38px !important;font-size: 12px !important;padding-left: 12px !important;padding-right: 12px !important;margin-top: 4px !important;margin-bottom: 4px !important;border-radius: 9999px !important;background: #ece3d6 !important;color: #6b625b !important;}.open-file-list .tile.active, #open-file-list .tile.active{background: #fbf8f5 !important;color: #1e40af !important;border: 1px solid #1e40af !important;}@keyframes acode-sidebar-enter-terracota-costera-y-anil{0%{transform: perspective(1100px) translate3d(26px, 0, 0) rotateY(-22deg) scale(0.96);opacity: 0;filter: none;}100%{transform: perspective(1100px) translate3d(0, 0, 0) rotateY(0deg) scale(1);opacity: 1;filter: none;}}@keyframes acode-mask-enter-terracota-costera-y-anil{0%{opacity: 0;}100%{opacity: 1;}}div#sidebar, div.sidebar{background: rgba(251, 248, 245, 0.85) !important;color: #2c2825 !important;width: 232px !important;max-width: calc(100vw - 20px) !important;left: auto !important;right: 8px !important;top: 8% !important;bottom: auto !important;height: 84% !important;max-height: none !important;margin: 0 !important;flex-direction: row-reverse !important;border-radius: 12px !important;border: 1px solid #e5dcd0 !important;backdrop-filter: blur(16px) !important;-webkit-backdrop-filter: blur(16px) !important;box-shadow: 0px 4px 12px 0px rgba(44, 40, 37, 0.12) !important;overflow: hidden !important;transform-origin: right center !important;will-change: transform, opacity, filter;}div#sidebar.phone.show, div.sidebar.phone.show, div#sidebar.show, div.sidebar.show{transform: perspective(1100px) translate3d(0, 0, 0) rotateY(0deg) scale(1);opacity: 1;filter: none;pointer-events: auto;transition: transform 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 238ms ease, filter 280ms ease, box-shadow 280ms ease;animation: acode-sidebar-enter-terracota-costera-y-anil 300ms cubic-bezier(0.22, 1, 0.36, 1) 1;}div#sidebar.tab:not(.hide):not([aria-hidden=\"true\"]), div.sidebar.tab:not(.hide):not([aria-hidden=\"true\"]){transform: perspective(1100px) translate3d(0, 0, 0) rotateY(0deg) scale(1);opacity: 1;filter: none;pointer-events: auto;transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 255ms ease, filter 300ms ease, box-shadow 300ms ease;animation: none;}div#sidebar.phone:not(.show), div.sidebar.phone:not(.show), div#sidebar.hide, div.sidebar.hide, div#sidebar[aria-hidden=\"true\"], div.sidebar[aria-hidden=\"true\"]{left: auto !important;right: 8px !important;transform: perspective(1100px) translate3d(26px, 0, 0) rotateY(-22deg) scale(0.96);opacity: 0;filter: none;box-shadow: none !important;pointer-events: none;transition: transform 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 238ms ease, filter 280ms ease, box-shadow 280ms ease;animation: none;}div#sidebar .container, div#sidebar .container > .list > ul, div#sidebar .apps .app-icons-container{scroll-behavior: smooth;overscroll-behavior: contain;}div#sidebar + .mask, div.sidebar + .mask, #acode-sidebar-mask{background: transparent !important;backdrop-filter: blur(8px) !important;-webkit-backdrop-filter: blur(8px) !important;transition: opacity 280ms ease, backdrop-filter 280ms ease;}div#sidebar.show + .mask, div.sidebar.show + .mask{opacity: 1;pointer-events: auto;animation: acode-mask-enter-terracota-costera-y-anil 300ms ease 1;}div#sidebar.phone:not(.show) + .mask, div.sidebar.phone:not(.show) + .mask, div#sidebar.hide + .mask, div.sidebar.hide + .mask, div#sidebar[aria-hidden=\"true\"] + .mask, div.sidebar[aria-hidden=\"true\"] + .mask{opacity: 0;pointer-events: none;}#plugin h1#sidebar, #plugin h2#sidebar, #plugin h3#sidebar, #plugin h4#sidebar, #plugin h5#sidebar, #plugin h6#sidebar, .md h1#sidebar, .md h2#sidebar, .md h3#sidebar, .md h4#sidebar, .md h5#sidebar, .md h6#sidebar{position: static !important;display: block !important;width: auto !important;max-width: none !important;height: auto !important;max-height: none !important;left: auto !important;right: auto !important;top: auto !important;bottom: auto !important;z-index: auto !important;transform: none !important;opacity: 1 !important;filter: none !important;background: transparent !important;color: inherit !important;border: none !important;border-radius: 0 !important;box-shadow: none !important;backdrop-filter: none !important;-webkit-backdrop-filter: none !important;pointer-events: auto !important;animation: none !important;transition: none !important;}body.no-animation div#sidebar, body.no-animation div.sidebar, body.no-animation div#sidebar + .mask, body.no-animation div.sidebar + .mask{animation: none !important;transition: none !important;}@media (prefers-reduced-motion: reduce){div#sidebar, div.sidebar, div#sidebar + .mask, div.sidebar + .mask{animation: none !important;transition: none !important;}}div#sidebar .header, div.sidebar .header{background: rgba(244, 237, 228, 0.38) !important;color: #2c2825 !important;border-bottom: 1px solid #e5dcd0 !important;}div#sidebar .tile:hover, div.sidebar .tile:hover{background: #f0e7dd !important;}div#sidebar .tile.active, div.sidebar .tile.active{background: #e5dcd0 !important;color: #1e40af !important;}div#sidebar .icon, div.sidebar .icon{color: #1e40af !important;}div#sidebar .folder .icon, div.sidebar .folder .icon{color: #c2410c !important;}:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav{background: rgba(244, 237, 228, 0.38) !important;border-left: 1px solid #e5dcd0 !important;border-right: none !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(button,a,.app,.icon,.icon::before,i,i::before,svg){color: #6b625b !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(svg:not([fill=\"none\"]),svg:not([fill=\"none\"]) [fill]:not([fill=\"none\"])){fill: currentColor !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(svg[stroke]:not([stroke=\"none\"]),svg [stroke]:not([stroke=\"none\"])){stroke: currentColor !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),a:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),.app:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])){background: #1e40af !important;color: #ffffff !important;border-radius: 8px !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) :is(.icon,i,span,svg){background: transparent !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])::before,:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) :is(.icon,.icon::before,i,i::before,span,svg)){color: #ffffff !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg:not([fill=\"none\"]),:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg:not([fill=\"none\"]) [fill]:not([fill=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) svg:not([fill=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])[fill]:not([fill=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) [fill]:not([fill=\"none\"])){fill: currentColor !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg[stroke]:not([stroke=\"none\"]),:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg [stroke]:not([stroke=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])[stroke]:not([stroke=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) [stroke]:not([stroke=\"none\"])){stroke: currentColor !important;}.prompt, .context-menu, .palette, .box, dialog, #context-menu, .menu{background: rgba(251, 248, 245, 0.95) !important;color: #2c2825 !important;border: 1px solid #e5dcd0 !important;border-radius: 12px !important;box-shadow: 0px 4px 12px 0px rgba(44, 40, 37, 0.12) !important;backdrop-filter: blur(12px) !important;-webkit-backdrop-filter: blur(12px) !important;}.prompt + .mask, .prompt-overlay, dialog::backdrop{background: rgba(0, 0, 0, 0.3) !important;backdrop-filter: none !important;-webkit-backdrop-filter: none !important;}.prompt button.ok, button.primary, .btn-primary{background: #1e40af !important;color: #ffffff !important;}div#editor, div#editor .cm-editor, .cm-editor{background-color: #fbf8f5 !important;color: #2c2825 !important;}.cm-editor .cm-scroller{background-color: #fbf8f5 !important;}.cm-editor .cm-content{caret-color: #1e40af !important;color: #2c2825 !important;}.cm-editor .cm-line{text-shadow: none !important;}.cm-editor .cm-gutters{background: #fbf8f5 !important;color: #a89f94 !important;border-right: none !important;text-shadow: none !important;}.cm-editor .cm-activeLine, .cm-editor .cm-activeLineGutter{background: #f4ede4 !important;}.cm-editor .cm-selectionBackground, .cm-editor .cm-content ::selection{background: #dbeafe !important;}.cm-editor .cm-cursor, .cm-editor .cm-dropCursor{border-left-color: #1e40af !important;}#quick-tools, .quick-tools{background: #f4ede4 !important;border-top: 1px solid #e5dcd0 !important;min-height: 36px !important;color: #2c2825 !important;}#quick-tools button, .quick-tools button{background: #fbf8f5 !important;color: #2c2825 !important;border-radius: 6px !important;}#quick-tools button[data-action=\"key\"][data-value=\"9\"], .quick-tools .tab-key{color: #1e40af !important;}.terminal-container, .xterm, .xterm .xterm-viewport, .xterm .xterm-screen{background-color: #fbf8f5 !important;color: #2c2825 !important;}.terminal-container .terminal-header, .terminal-container .terminal-tabs{background-color: #fbf8f5 !important;color: #2c2825 !important;border-color: #e5dcd0 !important;}.terminal-container .terminal-tab.active{background-color: #fbf8f5 !important;color: #1e40af !important;border-bottom-color: #1e40af !important;}.xterm .xterm-selection div{background-color: #dbeafe !important;}.xterm .xterm-viewport::-webkit-scrollbar-thumb{background-color: #d1c7bc !important;}::-webkit-scrollbar-thumb{background: #d1c7bc !important;}";
  var THEME_TERMINAL = {"background":"#fbf8f5","foreground":"#2c2825","cursor":"#1e40af","cursorAccent":"#fbf8f5","selectionBackground":"#dbeafe","black":"#3d3936","red":"#dc2626","green":"#047857","yellow":"#b45309","blue":"#c2410c","magenta":"#1e40af","cyan":"#1e40af","white":"#dad7d4","brightBlack":"#8c8279","brightRed":"#bf2427","brightGreen":"#066a51","brightYellow":"#9d4b0e","brightBlue":"#a93b10","brightMagenta":"#1c3a9c","brightCyan":"#1c3a9c","brightWhite":"#25221f"};
  var ICON_PACK = {"f":[["acode-tabler-icons","assets/fonts/tabler-icons.woff2","woff2"]],"b":"div#sidebar .folder .icon, div.sidebar .folder .icon, div#sidebar .tile > .icon.folder, div#sidebar .tile[data-type=\"dir\"] > .icon, div#sidebar .file .icon, div.sidebar .file .icon, div#sidebar .tile > .file, div#sidebar .tile > [class*=\"file_type_\"], div#sidebar [class*=\"file_type_\"], .open-file-list .tile .file, #open-file-list .tile .file, .open-file-list .tile [class*=\"file_type_\"], #open-file-list .tile [class*=\"file_type_\"], .open-file-list .tile .file-type, #open-file-list .tile .file-type{background-image: none !important;background-color: transparent !important;font-size: 0 !important;line-height: 0 !important;min-width: 18px !important;min-height: 18px !important;display: inline-flex !important;align-items: center !important;justify-content: center !important;}div#sidebar .folder .icon::after, div.sidebar .folder .icon::after, div#sidebar .tile > .icon.folder::after, div#sidebar .tile[data-type=\"dir\"] > .icon::after, div#sidebar .file .icon::after, div.sidebar .file .icon::after, div#sidebar .tile > .file::after, div#sidebar .tile > [class*=\"file_type_\"]::after, div#sidebar [class*=\"file_type_\"]::after, .open-file-list .tile .file::after, #open-file-list .tile .file::after, .open-file-list .tile [class*=\"file_type_\"]::after, #open-file-list .tile [class*=\"file_type_\"]::after, .open-file-list .tile .file-type::after, #open-file-list .tile .file-type::after{content: none !important;display: none !important;opacity: 0 !important;}div#sidebar .folder .icon::before, div.sidebar .folder .icon::before, div#sidebar .tile > .icon.folder::before, div#sidebar .tile[data-type=\"dir\"] > .icon::before, div#sidebar .file .icon::before, div.sidebar .file .icon::before, div#sidebar .tile > .file::before, div#sidebar .tile > [class*=\"file_type_\"]::before, div#sidebar [class*=\"file_type_\"]::before, .open-file-list .tile .file::before, #open-file-list .tile .file::before, .open-file-list .tile [class*=\"file_type_\"]::before, #open-file-list .tile [class*=\"file_type_\"]::before, .open-file-list .tile .file-type::before, #open-file-list .tile .file-type::before{display: inline-flex !important;align-items: center !important;justify-content: center !important;font-style: normal !important;font-weight: 400 !important;font-variant: normal !important;text-transform: none !important;font-size: 16px !important;line-height: 1 !important;opacity: 1 !important;visibility: visible !important;background-image: none !important;-webkit-font-smoothing: antialiased !important;-moz-osx-font-smoothing: grayscale !important;}div#sidebar .folder .icon::before, div.sidebar .folder .icon::before, div#sidebar .tile > .icon.folder::before, div#sidebar .tile[data-type=\"dir\"] > .icon::before, div#sidebar .list.collapsible.hidden > .tile > .icon.folder::before{content: \"\\f749\" !important;font-family: \"acode-tabler-icons\" !important;color: #c2410c !important;}div#sidebar .folder.open .icon::before, div.sidebar .folder.open .icon::before, div#sidebar .list.collapsible:not(.hidden) > .tile > .icon.folder::before, div#sidebar .tile[data-type=\"dir\"].open > .icon::before, div#sidebar .tile[aria-expanded=\"true\"] > .icon.folder::before{content: \"\\faf7\" !important;font-family: \"acode-tabler-icons\" !important;color: #c2410c !important;}div#sidebar .file .icon::before, div.sidebar .file .icon::before, div#sidebar .file::before, div#sidebar [class*=\"file_type_\"]::before, .open-file-list .tile .file::before, #open-file-list .tile .file::before, .open-file-list .tile [class*=\"file_type_\"]::before, #open-file-list .tile [class*=\"file_type_\"]::before, .open-file-list .tile .file-type::before, #open-file-list .tile .file-type::before{content: \"\\eaa4\" !important;font-family: \"acode-tabler-icons\" !important;color: #1e40af !important;}","r":[["\\fb0c","#f97316",["html","htm","xhtml"],["html","htm","xhtml","xht"],[],[]],["\\fb08","#a855f7",["css"],["css"],[],[]],["\\edd4","#e879f9",["scss","sass"],["scss","sass"],[],[]],["\\edd4","#818cf8",["less"],["less"],[],[]],["\\fb0e","#facc15",["js","javascript","cjs","mjs"],["js","mjs","cjs"],[],[]],["\\fb0f","#38bdf8",["jsx","reactjs"],["jsx"],[],[]],["\\fb17","#3b82f6",["ts","typescript","tsconfig"],["ts","mts","cts"],[],[]],["\\fb18","#22d3ee",["tsx","reactts"],["tsx"],[],[]],["\\f5f1","#60a5fa",["typescriptdef"],[],[],[]],["\\fb1a","#34d399",["vue","vuejs"],["vue"],[],[]],["\\f0df","#fb7185",["svelte"],["svelte"],[],[]],["\\fdb9","#fb923c",["astro"],["astro"],[],[]],["\\ef6b","#f43f5e",["angular"],[],[],[]],["\\eca1","#22d3ee",["tailwind"],[],[],[]],["\\edd4","#fb7185",["postcssconfig","postcss"],[],[],[]],["\\ea0b","#38bdf8",["webpack"],[],[],[]],["\\ea0b","#f87171",["rollup"],[],[],[]],["\\ef0c","#facc15",["babel"],[],[],[]],["\\f029","#818cf8",["eslint"],[],[],[]],["\\f029","#f472b6",["prettier"],[],[],[]],["\\f5f2","#c084fc",["vite"],[],[],[]],["\\f0dd","#e2e8f0",["nextjs"],[],[],[]],["\\f0e0","#4ade80",["nuxtjs"],[],[],[]],["\\ef0c","#fbbf24",["testjs"],[],[],[]],["\\f5f1","#38bdf8",["testts"],[],[],[]],["\\ebcc","#eab308",["jsmap"],[],[],[]],["\\ebcc","#c084fc",["cssmap"],[],[],[]],["\\fcb2","#fb923c",["handlebars","hbs"],["hbs","handlebars"],[],[]],["\\fb11","#818cf8",["php"],["php","phtml"],[],[]],["\\ed01","#34d399",["py","python"],["py","pyw","pyi"],[],[]],["\\ef0e","#fb7185",["java"],["java"],[],[]],["\\ed6d","#c084fc",["kotlin","kt"],["kt","kts"],[],[]],["\\eb40","#2dd4bf",["gradle"],["gradle"],[],[]],["\\ec16","#4ade80",["android"],["apk","aab","slim"],[],[]],["\\fa55","#fb923c",["swift"],["swift"],[],[]],["\\f395","#38bdf8",["dart","dartlang"],["dart"],[],[]],["\\ede8","#60a5fa",["c"],["c","h"],[],[]],["\\f5fe","#38bdf8",["cpp","cppheader","c++"],["cpp","cc","cxx","hh","hpp","hxx"],[],[]],["\\f003","#a855f7",["csharp","cs"],["cs","csx"],[],[]],["\\f78d","#22d3ee",["go","golang"],["go"],[],[]],["\\fb14","#f87171",["rs","rust"],["rs"],[],[]],["\\eb65","#f43f5e",["rb","ruby"],["rb","rake","gemspec"],[],[]],["\\ebd0","#60a5fa",["lua","luau"],["lua","luau"],[],[]],["\\ebd0","#818cf8",["perl","pl"],["pl","pm"],[],[]],["\\fb09","#38bdf8",["r"],["r","rmd"],[],[]],["\\ec2c","#c084fc",["elixir"],["ex","exs"],[],[]],["\\f53f","#4ade80",["clojure","clojurescript","edn"],["clj","cljs","cljc","edn"],[],[]],["\\ebd0","#2dd4bf",["groovy"],["groovy","gvy"],[],[]],["\\ee08","#818cf8",["wasm","wat"],["wasm","wat"],[],[]],["\\ef8e","#94a3b8",["asm","gas"],["asm","s","gas"],[],[]],["\\ebcc","#fbbf24",["json","jsonc","jsconfig","jsbeautify"],["json","jsonc","hintrc"],[],[]],["\\f569","#f87171",["npm"],[],[],[]],["\\fd79","#38bdf8",["yarn"],[],[],[]],["\\fb1c","#fb923c",["xml"],["xml","xsl","plist"],[],[]],["\\f029","#f472b6",["yml","yaml"],["yml","yaml"],[],[]],["\\f029","#cbd5e1",["toml"],["toml"],[],[]],["\\f029","#facc15",["ini","properties","env"],["ini","cfg","conf","properties","env","editorconfig"],[],[]],["\\fb15","#2dd4bf",["sql","mysql","postgresql","sqlite"],["sql","sqlite","db"],[],[]],["\\f32c","#f472b6",["graphql","gql"],["graphql","gql"],[],[]],["\\f037","#60a5fa",["protobuf","proto"],["proto","pb"],[],[]],["\\fb09","#4ade80",["csv","tsv"],["csv","tsv"],[],[]],["\\ec41","#94a3b8",["md","markdown","mdx"],["md","mdx","markdown"],[],[]],["\\eaa2","#2dd4bf",["latex","stex","tex"],["tex","sty","bib","stex"],[],[]],["\\fb19","#94a3b8",["txt","text","plaintext","log"],["txt","text","log","plain"],[],[]],["\\ebc0","#fbbf24",["license"],[],[],[]],["\\fb10","#f87171",["pdf"],["pdf"],[],[]],["\\ebef","#4ade80",["sh","bash","shell","zsh"],["sh","bash","zsh","fish","bashrc","zshrc","bash_profile","zprofile","profile"],[],[]],["\\f5ed","#38bdf8",["powershell","ps1","bat"],["ps1","psm1","bat","cmd"],[],[]],["\\ef6f","#f97316",["git"],[],[],[]],["\\edca","#38bdf8",["docker","dockerfile"],[],[],[]],["\\eb40","#cbd5e1",["makefile"],["mk"],[],[]],["\\eb40","#38bdf8",["cmake"],["cmake"],[],[]],["\\eb20","#fb7185",["apache","htpasswd"],[],[],[]],["\\eb20","#34d399",["nginx"],[],[],[]],["\\eae2","#fbbf24",["lock"],["lock"],[],[]],["\\ecf1","#fb923c",["diff","patch"],["diff","patch"],[],[]],["\\fb12","#2dd4bf",["image"],["png","jpg","jpeg","gif","bmp","ico","webp","avif"],[],[]],["\\fb16","#fbbf24",["svg"],["svg"],[],[]],["\\ea9f","#f472b6",["audio"],["mp3","wav","ogg","flac","aac"],[],[]],["\\ed22","#c084fc",["video"],["mp4","m4a","mov","3gp","wmv","flv","avi","webm","mkv"],[],[]],["\\f041","#e2e8f0",["font"],["ttf","otf","woff","woff2","eot"],[],[]],["\\fb1d","#fbbf24",["compressed","archive","zip"],["zip","rar","7z","tar","gz","gzip","tgz","dmg","iso","bz2","xz"],[],[]],["\\ee08","#94a3b8",["binary"],["bin","exe","dll","so","o","class"],[],[]],["\\f5f1","#60a5fa",[],["d.ts"],[],[]],["\\ef0c","#fbbf24",[],["test.js","spec.js","test.jsx","spec.jsx"],[],[]],["\\f5f1","#38bdf8",[],["test.ts","spec.ts","test.tsx","spec.tsx"],[],[]],["\\ebcc","#eab308",[],["js.map"],[],[]],["\\ebcc","#c084fc",[],["css.map"],[],[]],["\\fb1d","#fbbf24",[],["tar.gz"],[],[]],["\\fb0e","#facc15",[],[],["gulpfile.js","gruntfile.js"],[]],["\\fb17","#3b82f6",[],[],["tsconfig.json","tsconfig.build.json","tsconfig.app.json","tsconfig.node.json"],[]],["\\f0df","#fb7185",[],[],["svelte.config.js","svelte.config.ts"],[]],["\\fdb9","#fb923c",[],[],["astro.config.mjs","astro.config.js","astro.config.ts"],[]],["\\ef6b","#f43f5e",[],[],["angular.json"],[]],["\\eca1","#22d3ee",[],[],["tailwind.config.js","tailwind.config.cjs","tailwind.config.mjs","tailwind.config.ts"],[]],["\\edd4","#fb7185",[],[],[".postcssrc",".postcssrc.json",".postcssrc.js","postcss.config.js","postcss.config.cjs","postcss.config.mjs","postcss.config.json"],[]],["\\ea0b","#38bdf8",[],[],["webpack.config.js","webpack.config.cjs","webpack.config.mjs","webpack.config.ts","webpack.config.babel.js"],[]],["\\ea0b","#f87171",[],[],["rollup.config.js","rollup.config.mjs","rollup.config.ts"],[]],["\\ef0c","#facc15",[],[],[".babelrc",".babelrc.json",".babelrc.js",".babelrc.cjs",".babelrc.mjs","babel.config.js","babel.config.cjs","babel.config.json"],[]],["\\f029","#818cf8",[],[],[".eslintrc",".eslintrc.js",".eslintrc.cjs",".eslintrc.json","eslint.config.js","eslint.config.cjs","eslint.config.mjs","eslint.config.ts","eslint.config.json"],[]],["\\f029","#f472b6",[],[],[".prettierrc",".prettierrc.json",".prettierrc.js","prettier.config.js","prettier.config.cjs","prettier.config.mjs"],[]],["\\f5f2","#c084fc",[],[],["vite.config.js","vite.config.ts","vite.config.mjs"],[]],["\\f0dd","#e2e8f0",[],[],["next.config.js","next.config.mjs","next.config.ts"],[]],["\\f0e0","#4ade80",[],[],["nuxt.config.js","nuxt.config.ts"],[]],["\\fb11","#818cf8",[],[],["composer.json","composer.lock"],[]],["\\ed01","#34d399",[],[],["pyproject.toml","requirements.txt","pipfile","pipfile.lock","poetry.lock"],[]],["\\ef0e","#fb7185",[],[],["pom.xml"],[]],["\\eb40","#2dd4bf",[],[],["build.gradle","build.gradle.kts","settings.gradle","settings.gradle.kts","gradle.properties"],[]],["\\ec16","#4ade80",[],[],["androidmanifest.xml"],[]],["\\f395","#38bdf8",[],[],["pubspec.yaml","pubspec.yml"],[]],["\\f78d","#22d3ee",[],[],["go.mod","go.sum"],[]],["\\fb14","#f87171",[],[],["cargo.toml","cargo.lock"],[]],["\\eb65","#f43f5e",[],[],["gemfile","rakefile","guardfile","vagrantfile"],[]],["\\ec2c","#c084fc",[],[],["mix.exs"],[]],["\\ebd0","#2dd4bf",[],[],["jenkinsfile"],[]],["\\ebcc","#fbbf24",[],[],["jsconfig.json","jsconfig.build.json",".jsbeautifyrc",".hintrc","vercel.json","firebase.json",".firebaserc"],[]],["\\f569","#f87171",[],[],["package.json","package-lock.json","npm-shrinkwrap.json",".npmrc",".nvmrc"],[]],["\\fd79","#38bdf8",[],[],["yarn.lock",".yarnrc",".yarnrc.yml","bun.lock"],[]],["\\fb1c","#fb923c",[],[],["sitemap.xml"],[]],["\\f029","#cbd5e1",[],[],["netlify.toml","wrangler.toml"],[]],["\\f029","#facc15",[],[],[".env",".env.local",".env.development",".env.production",".env.test",".editorconfig"],[".env."]],["\\fb19","#94a3b8",[],[],["procfile","robots.txt"],[]],["\\ebc0","#fbbf24",[],[],["license","licence","copying","license.md","license.txt"],[]],["\\ebef","#4ade80",[],[],[".bashrc",".zshrc",".bash_profile",".zprofile",".zlogin",".zlogout",".zshenv",".profile",".bash_login",".bash_logout"],[]],["\\ef6f","#f97316",[],[],[".gitignore",".gitattributes",".gitmodules",".gitkeep",".gitconfig",".mailmap"],[]],["\\edca","#38bdf8",[],[],["dockerfile","dockerfile.dev","dockerfile.prod",".dockerignore","docker-compose.yml","docker-compose.yaml","compose.yml","compose.yaml"],["dockerfile."]],["\\eb40","#cbd5e1",[],[],["makefile","gnumakefile"],[]],["\\eb40","#38bdf8",[],[],["cmakelists.txt"],[]],["\\eb20","#fb7185",[],[],[".htaccess",".htpasswd"],[]],["\\eb20","#34d399",[],[],["nginx.conf"],[]]]};
  var activeBaseUrl = '';
  var registeredThemeId = THEME_NAME.toLowerCase();
  var appThemeListener = null;
  var THEME_COLORS = {"primaryColor":"#fbf8f5","darkenedPrimaryColor":"#f4ede4","secondaryColor":"#fbf8f5","primaryTextColor":"#2c2825","secondaryTextColor":"#8c8279","activeColor":"#1e40af","activeIconColor":"#1e40af","linkTextColor":"#1e40af","errorTextColor":"#dc2626","borderColor":"#e5dcd0","popupBackgroundColor":"#fbf8f5","popupTextColor":"#2c2825","popupActiveColor":"#e5dcd0","popupIconColor":"#1e40af","buttonBackgroundColor":"#1e40af","buttonTextColor":"#ffffff","buttonActiveColor":"#1d4ed8","scrollbarColor":"#d1c7bc","boxShadowColor":"rgba(44, 40, 37, 0.12)"};
  var THEME_EDITOR = {"id":"acode_theme_terracota_costera_y_anil","caption":"Terracota Costera y Añil","dark":false,"background":"#fbf8f5","foreground":"#2c2825","selection":"#dbeafe","lineNumbers":"#a89f94","activeLine":"#f4ede4","cursor":"#1e40af","keyword":"#c2410c","string":"#047857","comment":"#8c8279","function":"#1e40af","number":"#b45309","variable":"#2c2825","operator":"#4b5563","type":"#7c3aed","syntaxFilters":{"keyword":"none","string":"none","comment":"none","function":"none","number":"none","variable":"none","operator":"none","type":"none"}};

  function buildFontFacesCss(pack, baseUrl) {
    if (!pack || !pack.f || !pack.f.length) return '';
    var prefix =
      typeof baseUrl === 'string' && baseUrl
        ? baseUrl.charAt(baseUrl.length - 1) === '/'
          ? baseUrl
          : baseUrl + '/'
        : '';
    var css = '';
    for (var i = 0; i < pack.f.length; i++) {
      var f = pack.f[i];
      css +=
        '@font-face{font-family:"' +
        f[0] +
        '";src:url("' +
        prefix +
        f[1] +
        '") format("' +
        f[2] +
        '");font-weight:400;font-style:normal;font-display:swap;}';
    }
    return css;
  }

  function buildIconCss(pack, baseUrl) {
    if (!pack) return '';
    var css = buildFontFacesCss(pack, baseUrl) + pack.b;
    var sel = function (a) {
      return ':is(div#sidebar .tile[' + a + ']>.icon,:is(.open-file-list,#open-file-list) .tile[' + a + '] :is(.file,.file-type))::before';
    };
    for (var i = 0; i < pack.r.length; i++) {
      var e = pack.r[i], s = [];
      for (var j = 0; j < e[2].length; j++) s.push(':is(div#sidebar,.open-file-list,#open-file-list) .file_type_' + e[2][j] + '::before');
      for (var j = 0; j < e[3].length; j++) s.push(sel('data-name$=".' + e[3][j] + '" i'));
      for (var j = 0; j < e[4].length; j++) s.push(sel('data-name="' + e[4][j] + '" i'));
      for (var j = 0; j < e[5].length; j++) s.push(sel('data-name^="' + e[5][j] + '" i'));
      if (s.length) css += s.join(',') + '{content:"' + e[0] + '" !important;' + (e[1] ? 'color:' + e[1] + ' !important;' : '') + '}';
    }
    return css;
  }

  function injectStyles() {
    var fullCss = THEME_CSS + buildIconCss(ICON_PACK, activeBaseUrl);
    var existing = document.getElementById(STYLE_ID);
    if (existing) {
      existing.textContent = fullCss;
      return;
    }
    var styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = fullCss;
    document.head.appendChild(styleEl);
  }

  function removeStyles() {
    var existing = document.getElementById(STYLE_ID);
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
  }

  function getCurrentAppTheme(settings) {
    if (!settings) return '';
    if (typeof settings.get === 'function') {
      return settings.get('appTheme') || '';
    }
    if (settings.value && settings.value.appTheme) {
      return settings.value.appTheme;
    }
    return '';
  }

  function isThemeSelected(appThemeValue) {
    var current = appThemeValue;
    if (current === undefined || current === null || current === '') {
      if (typeof acode !== 'undefined' && acode.require) {
        try {
          current = getCurrentAppTheme(acode.require('settings'));
        } catch (_e) {
          current = '';
        }
      }
    }
    if (typeof current !== 'string') return false;
    var normalized = current.trim().toLowerCase();
    return normalized === registeredThemeId || normalized === THEME_NAME.toLowerCase();
  }

  function syncThemeStyles(appThemeValue) {
    if (isThemeSelected(appThemeValue)) {
      injectStyles();
    } else {
      removeStyles();
    }
  }

  function detachThemeListener() {
    if (!appThemeListener || typeof acode === 'undefined' || !acode.require) {
      appThemeListener = null;
      return;
    }
    try {
      var settings = acode.require('settings');
      if (settings && typeof settings.off === 'function') {
        settings.off('update:appTheme', appThemeListener);
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] settings unmount:', err);
    }
    appThemeListener = null;
  }

  function attachThemeListener() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var settings = acode.require('settings');
      if (!settings || typeof settings.on !== 'function') return;
      detachThemeListener();
      appThemeListener = function (nextAppTheme) {
        syncThemeStyles(nextAppTheme);
      };
      settings.on('update:appTheme', appThemeListener);
    } catch (err) {
      console.warn('[' + THEME_NAME + '] settings listener fallback:', err);
    }
  }

  function compactTags(list) {
    var result = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i]) result.push(list[i]);
    }
    return result;
  }

  function makeTagRule(tags, color, filterCss, extra) {
    var rule = { tag: tags.length === 1 ? tags[0] : tags, color: color };
    if (filterCss && filterCss !== 'none') {
      rule.filter = filterCss;
    }
    if (extra) {
      Object.keys(extra).forEach(function (k) {
        rule[k] = extra[k];
      });
    }
    return rule;
  }

  function buildCodeMirrorExtension(editorThemes) {
    var cm = editorThemes.cm;
    var createTheme = editorThemes.createTheme;
    var createHighlightStyle = editorThemes.createHighlightStyle;
    var t = cm && cm.tags ? cm.tags : null;
    var highlightStyle;

    if (t && typeof createHighlightStyle === 'function') {
      var filters = THEME_EDITOR.syntaxFilters || {};
      var rules = [];
      var keywordTags = compactTags([
        t.keyword,
        t.controlKeyword,
        t.operatorKeyword,
        t.definitionKeyword,
        t.moduleKeyword,
        t.modifier,
      ]);
      var stringTags = compactTags([
        t.string,
        typeof t.special === 'function' && t.string ? t.special(t.string) : null,
        t.regexp,
      ]);
      var commentTags = compactTags([t.comment, t.lineComment, t.blockComment, t.docComment]);
      var fnTags = compactTags([
        typeof t.function === 'function' && t.variableName ? t.function(t.variableName) : null,
        typeof t.function === 'function' && t.propertyName ? t.function(t.propertyName) : null,
        typeof t.definition === 'function' && typeof t.function === 'function' && t.variableName
          ? t.definition(t.function(t.variableName))
          : null,
      ]);
      var numberTags = compactTags([t.number, t.integer, t.float, t.bool, t.atom]);
      var variableTags = compactTags([t.variableName, t.propertyName, t.attributeName]);
      var operatorTags = compactTags([
        t.operator,
        t.punctuation,
        t.compareOperator,
        t.arithmeticOperator,
        t.logicOperator,
      ]);
      var typeTags = compactTags([
        t.typeName,
        t.className,
        t.namespace,
        t.tagName,
        typeof t.standard === 'function' && t.typeName ? t.standard(t.typeName) : null,
      ]);

      if (keywordTags.length) rules.push(makeTagRule(keywordTags, THEME_EDITOR.keyword, filters.keyword));
      if (stringTags.length) rules.push(makeTagRule(stringTags, THEME_EDITOR.string, filters.string));
      if (commentTags.length) {
        rules.push(makeTagRule(commentTags, THEME_EDITOR.comment, filters.comment, { fontStyle: 'italic' }));
      }
      if (fnTags.length) rules.push(makeTagRule(fnTags, THEME_EDITOR.function, filters.function));
      if (numberTags.length) rules.push(makeTagRule(numberTags, THEME_EDITOR.number, filters.number));
      if (variableTags.length) rules.push(makeTagRule(variableTags, THEME_EDITOR.variable, filters.variable));
      if (operatorTags.length) rules.push(makeTagRule(operatorTags, THEME_EDITOR.operator, filters.operator));
      if (typeTags.length) rules.push(makeTagRule(typeTags, THEME_EDITOR.type, filters.type));
      if (t.invalid) rules.push(makeTagRule([t.invalid], THEME_COLORS.errorTextColor || '#ff6b6b'));

      highlightStyle = createHighlightStyle(rules);
    }

    return createTheme({
      dark: THEME_EDITOR.dark,
      styles: {
        '&': {
          color: THEME_EDITOR.foreground,
          backgroundColor: THEME_EDITOR.background,
        },
        '.cm-scroller': {
          backgroundColor: THEME_EDITOR.background,
        },
        '.cm-content': {
          caretColor: THEME_EDITOR.cursor,
          color: THEME_EDITOR.foreground,
        },
        '.cm-cursor, .cm-dropCursor': {
          borderLeftColor: THEME_EDITOR.cursor,
        },
        '.cm-selectionBackground, .cm-content ::selection': {
          backgroundColor: THEME_EDITOR.selection,
        },
        '&.cm-focused .cm-selectionBackground': {
          backgroundColor: THEME_EDITOR.selection,
        },
        '.cm-gutters': {
          backgroundColor: THEME_EDITOR.background,
          color: THEME_EDITOR.lineNumbers,
          border: 'none',
        },
        '.cm-activeLine': {
          backgroundColor: THEME_EDITOR.activeLine,
        },
        '.cm-activeLineGutter': {
          backgroundColor: THEME_EDITOR.activeLine,
          color: THEME_EDITOR.foreground,
        },
      },
      highlightStyle: highlightStyle,
    });
  }

  function registerCodeMirrorTheme() {
    if (typeof acode === 'undefined' || !acode.require) return false;
    try {
      var editorThemes = acode.require('editorThemes');
      if (
        !editorThemes ||
        typeof editorThemes.register !== 'function' ||
        typeof editorThemes.createTheme !== 'function'
      ) {
        return false;
      }

      editorThemes.register({
        id: EDITOR_THEME_ID,
        caption: THEME_EDITOR.caption,
        dark: THEME_EDITOR.dark,
        getExtension: function () {
          return buildCodeMirrorExtension(editorThemes);
        },
        config: {
          name: EDITOR_THEME_ID,
          dark: THEME_EDITOR.dark,
          background: THEME_EDITOR.background,
          foreground: THEME_EDITOR.foreground,
          keyword: THEME_EDITOR.keyword,
          string: THEME_EDITOR.string,
          number: THEME_EDITOR.number,
          comment: THEME_EDITOR.comment,
          function: THEME_EDITOR.function,
          variable: THEME_EDITOR.variable,
          operator: THEME_EDITOR.operator,
          type: THEME_EDITOR.type,
        },
      });

      return true;
    } catch (err) {
      console.warn('[' + THEME_NAME + '] editorThemes fallback:', err);
      return false;
    }
  }

  function unregisterCodeMirrorTheme() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var editorThemes = acode.require('editorThemes');
      if (editorThemes && typeof editorThemes.unregister === 'function') {
        editorThemes.unregister(EDITOR_THEME_ID);
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] editorThemes unmount:', err);
    }
  }

  function registerTerminalTheme() {
    if (typeof acode === 'undefined' || !acode.require) return false;
    try {
      var terminal = acode.require('terminal');
      if (
        !terminal ||
        !terminal.themes ||
        typeof terminal.themes.register !== 'function'
      ) {
        return false;
      }
      if (typeof terminal.themes.unregister === 'function') {
        try {
          terminal.themes.unregister(TERMINAL_THEME_ID, PLUGIN_ID);
        } catch (_e) {}
      }
      terminal.themes.register(TERMINAL_THEME_ID, THEME_TERMINAL, PLUGIN_ID);
      return true;
    } catch (err) {
      console.warn('[' + THEME_NAME + '] terminal.themes fallback:', err);
      return false;
    }
  }

  function unregisterTerminalTheme() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var terminal = acode.require('terminal');
      if (
        terminal &&
        terminal.themes &&
        typeof terminal.themes.unregister === 'function'
      ) {
        terminal.themes.unregister(TERMINAL_THEME_ID, PLUGIN_ID);
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] terminal.themes unmount:', err);
    }
  }

  function registerAcodeTheme() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var themes = acode.require('themes');
      var ThemeBuilder = acode.require('themeBuilder');
      if (themes && ThemeBuilder) {
        var customTheme = new ThemeBuilder(THEME_NAME, THEME_TYPE, THEME_VERSION);
        registeredThemeId = String(customTheme.id || THEME_NAME).toLowerCase();

        customTheme.autoDarkened = false;
        Object.keys(THEME_COLORS).forEach(function (key) {
          customTheme[key] = THEME_COLORS[key];
        });
        customTheme.preferredEditorTheme = EDITOR_THEME_ID;
        customTheme.preferredTerminalTheme = TERMINAL_THEME_ID;

        if (typeof themes.get === 'function' && themes.get(THEME_NAME)) {
          if (typeof themes.update === 'function') {
            themes.update(customTheme);
          }
        } else if (typeof themes.add === 'function') {
          themes.add(customTheme);
          if (typeof themes.update === 'function') {
            themes.update(customTheme);
          }
        }

        if (typeof themes.get === 'function') {
          var registered = themes.get(THEME_NAME);
          if (registered) {
            registered.autoDarkened = false;
            registered.darkenedPrimaryColor = THEME_COLORS.darkenedPrimaryColor;
            registered.preferredEditorTheme = EDITOR_THEME_ID;
            registered.preferredTerminalTheme = TERMINAL_THEME_ID;
          }
        }
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] ThemeBuilder fallback:', err);
    }
  }

  if (typeof acode !== 'undefined' && typeof acode.setPluginInit === 'function') {
    acode.setPluginInit(PLUGIN_ID, function (baseUrl) {
      activeBaseUrl = typeof baseUrl === 'string' ? baseUrl : '';
      registerCodeMirrorTheme();
      registerTerminalTheme();
      registerAcodeTheme();
      syncThemeStyles();
      attachThemeListener();
    });

    if (typeof acode.setPluginUnmount === 'function') {
      acode.setPluginUnmount(PLUGIN_ID, function () {
        detachThemeListener();
        unregisterTerminalTheme();
        unregisterCodeMirrorTheme();
        removeStyles();
      });
    }
  }
})();
