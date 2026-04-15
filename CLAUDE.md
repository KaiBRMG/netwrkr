# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install          # Install dependencies
npm start            # Start Expo dev server (opens QR code / tunnel)
npm run ios          # Start with iOS simulator
npm run android      # Start with Android emulator
npm run web          # Start web version
npm run lint         # Run ESLint via expo lint
npm run reset-project  # Move starter code to app-example/, reset app/ to blank
```

There is no test runner configured yet.

## Architecture

**netwrkr** is a React Native app built with [Expo](https://expo.dev) and [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing). It targets iOS, Android, and web from a single codebase. React 19 Compiler is enabled (`experiments.reactCompiler: true` in app.json), and the new React Native architecture is on (`newArchEnabled: true`).

### Routing

Expo Router maps the `app/` directory to routes:

- `app/_layout.tsx` — Root layout: wraps the app in `ThemeProvider`, defines the `Stack` navigator with `(tabs)` as anchor and `modal` as a stack screen.
- `app/(tabs)/_layout.tsx` — Tab navigator (Home, Explore). Tab bar uses `HapticTab` for haptic feedback on press.
- `app/(tabs)/index.tsx`, `app/(tabs)/explore.tsx` — Tab screen content.
- `app/modal.tsx` — Modal screen reachable via `router.push('/modal')`.

### Theming

All theme values live in [constants/theme.ts](constants/theme.ts):

- `Colors` — light/dark color tokens (`text`, `background`, `tint`, `icon`, tab icon colors).
- `Fonts` — platform-specific font stacks (iOS system fonts, web CSS stacks, Android fallbacks).

Theme-aware components use the `useThemeColor` hook ([hooks/use-theme-color.ts](hooks/use-theme-color.ts)), which reads `Colors` based on the active color scheme. `ThemedText` and `ThemedView` are the base themed primitives — prefer extending these over adding raw `StyleSheet` color values.

IMPORTANT: Use HeroUI only for all visual styling and UI components.

### Path Aliases

`@/` resolves to the repo root (configured in [tsconfig.json](tsconfig.json)). Use `@/components/...`, `@/constants/...`, `@/hooks/...` etc. throughout.

### Platform-specific files

Expo resolves `.ios.tsx` / `.web.ts` suffixes automatically. For example:
- `components/ui/icon-symbol.ios.tsx` uses native SF Symbols; `icon-symbol.tsx` is the cross-platform fallback using `lucide-react-native`.
- `hooks/use-color-scheme.web.ts` overrides the hook for web.

### Icons

- On iOS: `IconSymbol` wraps `expo-symbols` (SF Symbols).
- On Android/web: `IconSymbol` falls back to `lucide-react-native` SVG icons.
- `@expo/vector-icons` (Ionicons, MaterialIcons, etc.) is also available.
- IMPORTANT: Use `lucide-react-native` only. 

### Fonts

Only use the custom fonts in `assets/fonts/`. Load them with `expo-font` in the root layout before rendering.

### FlashList

Use `@shopify/flash-list` instead of the standard `FlatList`.

### UI/UX Practices

- Skeletal Loading: Instead of using spinning wheels, use shimmering skeletal loaders that match the layout of the content to give the perception of instant loading.
- Optimistic UI: When a user sends a message or updates a repair status, the UI should update immediately before the server response returns, making the app feel incredibly responsive.
- Colour scheme: #6D9773, #0C3B2E, #B46617, #FFBA00.
- Important: Use `HeroUI`, `lucide-react-native`, and `assets/fonts` for all styling and visual components.
- Always reference FRONTEND_DESIGN.md for UI/UX tasks.

<!-- HEROUI-NATIVE-AGENTS-MD-START -->
[HeroUI Native Docs Index]|root: ./.heroui-docs/native|STOP. What you remember about HeroUI Native is WRONG for this project. Always search docs and read before any task.|If docs missing, run this command first: heroui agents-md --native --output CLAUDE.md|components/(buttons):{button.mdx,close-button.mdx,link-button.mdx}|components/(collections):{menu.mdx,tag-group.mdx}|components/(controls):{slider.mdx,switch.mdx}|components/(data-display):{chip.mdx}|components/(feedback):{alert.mdx,skeleton-group.mdx,skeleton.mdx,spinner.mdx}|components/(forms):{checkbox.mdx,control-field.mdx,description.mdx,field-error.mdx,input-group.mdx,input-otp.mdx,input.mdx,label.mdx,radio-group.mdx,search-field.mdx,select.mdx,text-area.mdx,text-field.mdx}|components/(layout):{card.mdx,separator.mdx,surface.mdx}|components/(media):{avatar.mdx}|components/(navigation):{accordion.mdx,list-group.mdx,tabs.mdx}|components/(overlays):{bottom-sheet.mdx,dialog.mdx,popover.mdx,toast.mdx}|components/(utilities):{pressable-feedback.mdx,scroll-shadow.mdx}|getting-started/(handbook):{animation.mdx,colors.mdx,composition.mdx,portal.mdx,provider.mdx,styling.mdx,theming.mdx}|getting-started/(overview):{design-principles.mdx,quick-start.mdx}|getting-started/(ui-for-agents):{agent-skills.mdx,agents-md.mdx,llms-txt.mdx,mcp-server.mdx}|releases:{beta-10.mdx,beta-11.mdx,beta-12.mdx,beta-13.mdx,rc-1.mdx,rc-2.mdx,rc-3.mdx,rc-4.mdx,v1-0-0.mdx,v1-0-1.mdx}
<!-- HEROUI-NATIVE-AGENTS-MD-END -->
