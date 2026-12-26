export function BoardQuizView({
  options,
  choose,
}: {
  options: string[]
  choose: (v: string) => void
}) {
  return (
    <>
      {options.map((v, i) => (
        <button className="option" key={v} onClick={() => choose(v)}>
          <span>{'ABCD'[i]}</span>
          {v}
        </button>
      ))}
    </>
  )
}
