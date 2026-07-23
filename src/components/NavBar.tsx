export type ViewKey = 'welcome' | 'houses' | 'credit';

interface NavItem {
  key: ViewKey;
  label: string;
}

const ITEMS: NavItem[] = [
  { key: 'welcome', label: 'Welcome' },
  { key: 'houses', label: 'Houses' },
  { key: 'credit', label: 'Credit Check' },
];

interface NavBarProps {
  active: ViewKey;
  onNavigate: (key: ViewKey) => void;
}

export default function NavBar({ active, onNavigate }: NavBarProps) {
  return (
    <nav className="navbar">
      <span className="navbar-brand">AIOS</span>
      <ul className="navbar-links">
        {ITEMS.map((item) => (
          <li key={item.key}>
            <button
              type="button"
              className={item.key === active ? 'navbar-link active' : 'navbar-link'}
              onClick={() => onNavigate(item.key)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
