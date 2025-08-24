    import './LeftSideBar.css';
    import { NavLink, useLocation } from 'react-router-dom';

    import CancelIcon from '../../assets/icons/Cancel.png';
    import IntegrationIcon from '../../assets/icons/integration.png';
    import ChecksIcon from '../../assets/icons/checks.png';
    import DashboardIcon from '../../assets/icons/dashboard.png';
    import EmployeesIcon from '../../assets/icons/employees.png';
    import CaseIcon from '../../assets/icons/employes.png';
    import PlacesIcon from '../../assets/icons/places.png';

    const LeftSideBar = () => {
    const { pathname } = useLocation();
    const filtersActive = /^\/(service|category|technology)$/.test(pathname);

    return (
        <aside className="sidebar">
        <nav className="sidebar__nav">
            <ul className="sidebar__list">
            <li>
                <NavLink
                to="/requests"
                end
                className={({ isActive }) =>
                    `sidebar__link ${isActive ? 'active' : ''}`
                }
                >
                <img src={DashboardIcon} alt="Заявки" />
                <span>Заявки</span>
                </NavLink>
            </li>

            <li><div className="sidebar__link"><img src={ChecksIcon} alt="" /><span>Бриф</span></div></li>

            <li>
                <NavLink
                to="/service"
                className={() => `sidebar__link ${filtersActive ? 'active' : ''}`}
                >
                <img src={PlacesIcon} alt="Фильтры" />
                <span>Фильтры</span>
                </NavLink>
            </li>
            <li>
                <NavLink
                to="/reviews"
                className={({ isActive }) => `sidebar__link ${isActive ? 'active' : ''}`}
                >
                <img src={CancelIcon} alt="Отзывы" />
                <span>Отзывы</span>
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/categories-journal"
                    className={({ isActive }) => `sidebar__link ${isActive ? 'active' : ''}`}
                    >
                    <img src={EmployeesIcon} alt="Категории журнал" />
                    <span>Категории журнала</span>
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/cases"
                    className={({ isActive }) => `sidebar__link ${isActive ? 'active' : ''}`}
                    >
                    <img src={CaseIcon} alt="Кейсы" />
                    <span>Кейсы</span>
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/articles"
                    className={({ isActive }) => `sidebar__link ${isActive ? 'active' : ''}`}
                    >
                    <img src={IntegrationIcon} alt="Статьи" />
                    <span>Статьи</span>
                </NavLink>
            </li>
            </ul>
        </nav>
        </aside>
    );
    };

    export default LeftSideBar;
