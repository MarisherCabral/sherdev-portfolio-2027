// Why a project stands out, and how it works step by step

export default function CaseDetails({ project }) {
  return (
    <>
      <h4>Why it stands out</h4>
      <ul className="wins">{project.wins.map((w) => <li key={w}>{w}</li>)}</ul>
      <h4>How it works</h4>
      <ol className="how">
        {project.how.map(([title, text]) => (
          <li key={title}>
            <strong>{title}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </>
  )
}
