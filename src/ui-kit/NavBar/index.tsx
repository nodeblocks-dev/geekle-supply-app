import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {Navbar as NavbarBlock} from '@nodeblocks/frontend-navbar-block';
import {useEffect} from 'react';
import {toast} from 'react-toastify';

import {successMessages} from '../../constants';
import {routes} from '../../routes';
import {NavMenu} from './blocks';

export type LoggedOutNavbarProps = {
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
  isLoggedIn,
  isHideLinks,
  backButton,
  email,
  name,
  onLogout,
}: LoggedOutNavbarProps) => {
  const handleRedirect = (path: string) => () => {
    onRedirect(path);
  };

  useEffect(() => {
    if (window && window.location.pathname.includes('settings/verify-change-email-success')) {
      toast.success(successMessages.VERIFY_EMAIL_SUCCESS);
    }
  }, []);

  return (
    <NavbarBlock backgroundColor={backButton?.title ? 'secondary' : 'primary'}>
      <NavbarBlock.Left>
        {backButton?.title ? (
          <div className="nav-back-button" onClick={backButton.onClick}>
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
        ) : (
          <div onClick={isLoggedIn ? handleRedirect(routes.products) : handleRedirect(routes.home)}>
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
            <NavMenu onRedirect={onRedirect} email={email} name={name} onLogout={onLogout} isLoggedIn={isLoggedIn} />
          ) : (
            <div className="nav-right-item-container-logged-out">
              <Button className="nav-button" size="XS" onClick={handleRedirect(routes.login)}>
                ログイン
              </Button>
              <Button className="nav-button" textEmphasis size="XS" fill="fill" onClick={handleRedirect(routes.signUp)}>
                無料で利用申し込み
              </Button>
            </div>
          )}
        </NavbarBlock.Right>
      )}
    </NavbarBlock>
  );
};
