export const formats = [
  'tactical-puzzle',
  'blunder-timer',
  'capture-math',
  'real-intuition',
  'board-spotter',
  'blind-calc',
  'compare-moves',
  'board-quiz',
  'live-stockfish',
]
export const mistakes: Record<string, [string, string]> = {
  'Biếu quân': ['mental-os', 'mental-os-safety'],
  'Dính đòn chiến thuật': ['tactics', 'tactics-basic'],
  'Khai cuộc Trắng': ['italian-white', 'italian-w-foundation'],
  'Khai cuộc Đen': ['opening-principles', 'opening-principles-pillars'],
  'Bí kế hoạch': ['positional', 'positional-reroute'],
  'Thua tàn cuộc': ['endgames', 'endgames-king'],
  'Cháy giờ': ['mental-os', 'mental-os-clock'],
  'Mất bình tĩnh': ['mindset', 'mindset-tilt'],
}
export const axes = [
  'Tư duy',
  'Khai cuộc',
  'Chiến thuật',
  'Cấu trúc tốt',
  'Chiến lược',
  'Tính biến',
  'Tàn cuộc',
  'Ván mẫu',
]
