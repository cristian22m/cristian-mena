import { technologies, type Technology, type TechnologyId } from '../../data/technologies'

export function TechnologyList({ items, label }: { items: readonly TechnologyId[]; label?: string }) {
  return (
    <ul className="tech-list flex flex-wrap gap-2" role="list" aria-label={label}>
      {items.map((id) => {
        const { name, icon }: Technology = technologies[id]

        return (
          <li className="tech-chip inline-flex items-center gap-2" key={id}>
            {typeof icon === 'string' ? <img src={icon} alt="" /> : icon && (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={icon.path} fill={'#' + icon.hex} />
              </svg>
            )}
            <span>{name}</span>
          </li>
        )
      })}
    </ul>
  )
}
