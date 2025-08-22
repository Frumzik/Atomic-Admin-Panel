import './Auth.css';
import logo from '../../assets/img/logo-atomic.jpg';
import menIcon from '../../assets/icons/men.png';
import arrowIcon from '../../assets/icons/arrow.png';
import lockIcon from '../../assets/icons/lock.png';

const Auth = () => {
  return (
    <div className="auth">
      <section className="auth__card" aria-labelledby="auth-title">
        <header className="auth__brand">
          <img className="auth__logo" src={logo} alt="" />
        </header>

        <form className="auth__form" onSubmit={(e) => e.preventDefault()}>
          <div className="field">
            <img className="field__icon" src={menIcon} alt="" />
            <input
              className="field__input"
              type="email"
              placeholder="Почта"
              autoComplete="email"
            />
          </div>
          <div className="field">
            <img className="field__icon" src={lockIcon} alt="" />
            <input
              className="field__input"
              type="password"
              placeholder="Пароль"
              autoComplete="current-password"
            />
          </div>
          <div className="field">
            <img className="field__icon" src={arrowIcon} alt="" />
            <input
              className="field__input"
              inputMode="numeric"
              placeholder="Код"
            />
          </div>
        <button type="button" className="auth__code-link">запросить код</button>
<button type="submit" className="btn-auth btn--primary-auth">Войти</button>
          
        </form>
        
      </section>
    </div>
  );
};

export default Auth;