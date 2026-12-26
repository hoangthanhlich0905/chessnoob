let prompt: (Event & { prompt?: () => Promise<void> }) | undefined
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  prompt = e
})
export function install() {
  if (prompt?.prompt) {
    prompt.prompt()
    prompt = undefined
  } else
    alert(
      'Mở menu ba chấm của Chrome trên Android, chọn Cài đặt ứng dụng hoặc Thêm vào màn hình chính. Nếu đã cài, hãy mở ChessNoob từ màn hình chính.',
    )
}
