import React, { Component } from 'react';
import { Route, Switch, withRouter } from 'react-router-dom';
import './portfolio.css';
import Projects from '../Project/Projects.js';
import Main from '../Main/Main.js';
import Welcome from '../Welcome/welcome.js';
import ErrorPage from '../components/ErrorPage.js';
import { profileInfo, SOCIAL_LINKS, NAV_BUTTONS, CONTACT_MAILTO } from "../constants/const";

class Portfolio extends Component {
  handleContinue = () => {
    this.props.history.push('/about');
  };

  renderPage = () => {
    return (
      <Switch>
        <Route exact path="/" render={() => <Welcome onContinue={this.handleContinue} />} />
        <Route path="/about" component={Main} />
        <Route path="/projects" component={Projects} />
        <Route component={ErrorPage} />
      </Switch>
    );
  };

  render() {
    const { pathname } = this.props.location;
    const showNav = pathname !== '/';

    return (
      <div className="Portfolio">
        <div className="left">
          <div className="sidebar-brand">
            <div id="logo">
              <img id="logo-img" src="icons/picofme.jpg" alt="Philip Zhang" />
            </div>
            <div className="sidebar-identity">
              <div id="copyright">
                <p className="mobile-profile-name">Philip Zhang</p>
                <p id="bio">{profileInfo.alumniTag}</p>
                <p className="profile-credit">
                  <span className="name-colour">{profileInfo.name}</span> @ {profileInfo.copyrightYear}
                </p>
              </div>
              <div id="contacts">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img className="social-icon" src={social.icon} alt={social.name} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {showNav && (
            <nav className="navbuttons" aria-label="Primary">
              {NAV_BUTTONS.map((button) => (
                <button
                  key={button.path}
                  className={`button-style${pathname === button.path ? ' is-active' : ''}`}
                  aria-current={pathname === button.path ? 'page' : undefined}
                  type="button"
                  onClick={() => this.props.history.push(button.path)}
                >
                  {button.label}
                </button>
              ))}
              <button
                className="button-style"
                type="button"
                onClick={() => { window.location = CONTACT_MAILTO; }}
              >
                Contact
              </button>
            </nav>
          )}
        </div>

        <div className="right">
          {this.renderPage()}
        </div>
      </div>
    );
  }
}

export default withRouter(Portfolio);
