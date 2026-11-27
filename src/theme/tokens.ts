export const colors = {
  background: '#100D18', card: '#1B1725', elevated: '#272132', primary: '#A77BEA',
  lavender: '#D8B8F5', text: '#FFFFFF', secondary: '#A9A2B5', border: '#383044',
  positive: '#B9A0E8', danger: '#F08DAA',
} as const;

export const typography = {
  display: 'SpaceGrotesk_700Bold', heading: 'SpaceGrotesk_600SemiBold',
  body: 'Inter_400Regular', medium: 'Inter_500Medium', semibold: 'Inter_600SemiBold', bold: 'Inter_700Bold',
} as const;

export const layout = {
  screenGutter: 24,
  screenGutterCompact: 20,
  contentMaxWidth: 680,
  sectionGap: 22,
  cardPadding: 20,
  cardRadius: 24,
  controlRadius: 16,
  controlHeight: 52,
  buttonHeight: 54,
  tabBarClearance: 82,
} as const;

export const elevation = {
  card: {
    shadowColor: '#05020B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 2,
  },
} as const;
