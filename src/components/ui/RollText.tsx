/** Label that rolls up to reveal a copy of itself when the parent link or button is hovered. */
export function RollText({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="roll-track">
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </span>
    </span>
  )
}
