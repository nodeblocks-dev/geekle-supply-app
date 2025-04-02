import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {Navbar as NavbarBlock} from '@nodeblocks/frontend-navbar-block';

import {routes} from '../../routes';
import {NavMenu} from './blocks';

export type LoggedOutNavbarProps = {
  onToggleMenu: () => void;
  isMenuOpen: boolean;
  onRedirect: (path: string) => void;
  isLoggedIn: boolean;
  isHideLinks: boolean;
  backButton?: {
    title: string;
    onClick: () => void;
  };
  email: string;
  name: string;
  onLogout: () => void;
};

export const NavBar = ({
  onRedirect,
  onToggleMenu,
  isLoggedIn,
  isHideLinks,
  backButton,
  isMenuOpen,
  email,
  name,
  onLogout,
}: LoggedOutNavbarProps) => {
  const handleRedirect = (path: string) => () => {
    onRedirect(path);
  };

  return (
    <NavbarBlock backgroundColor={backButton?.title ? 'secondary' : 'primary'}>
      <NavbarBlock.Left>
        {backButton?.title ? (
          <div className="nav-back-button" onClick={backButton.onClick}>
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
        ) : (
          <div onClick={isLoggedIn ? handleRedirect(routes.applications) : handleRedirect(routes.home)}>
            <Typography className="text-bold-700" color="brand" type="heading" size="3XL">
              Geekle
            </Typography>
          </div>
        )}
      </NavbarBlock.Left>
      {backButton?.title && (
        <NavbarBlock.Center>
          <Typography type="heading" size="L" weight="bold">
            {backButton.title}
          </Typography>
        </NavbarBlock.Center>
      )}
      {!isHideLinks && !backButton && (
        <NavbarBlock.Right>
          {isLoggedIn ? (
            <NavMenu
              onToggleMenu={onToggleMenu}
              isMenuOpen={isMenuOpen}
              onRedirect={onRedirect}
              email={email}
              name={name}
              onLogout={onLogout}
              isLoggedIn={isLoggedIn}
            />
          ) : (
            <div className="nav-right-item-container-logged-out">
              <Button size="XS" onClick={handleRedirect(routes.login)}>
                ログイン
              </Button>
              <Button size="XS" fill="fill" onClick={handleRedirect(routes.signUp)}>
                無料で利用申し込み
              </Button>
            </div>
          )}
        </NavbarBlock.Right>
      )}
    </NavbarBlock>
  );
};
