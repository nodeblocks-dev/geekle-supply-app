import {Menu, MenuContainer, MenuItemHeader} from '@basaldev/blocks-frontend-framework';
import {Avatar, MenuItem} from '@basaldev/blocks-frontend-framework';
import React, {useEffect, useState} from 'react';

import {routes} from '../../routes';

type NavMenuDesktopProps = {
  email: string;
  name: string;
  isLoggedIn: boolean;
  onRedirect: (path: string) => void;
  onLogout: () => void;
};

export const NavMenu = ({onRedirect, email, name, onLogout, isLoggedIn}: NavMenuDesktopProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const onToggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };

  useEffect(() => {
    //todo: we need to fix menu component to close when clicking outside of the avatar and menu
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isMenuOpen && !target.closest('.nav-menu-user-avatar') && !target.closest('.popover-nav-menu-user-avatar')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen, setIsMenuOpen]);

  const handleLogout = () => {
    onLogout();
  };

  return (
    <React.Fragment>
      {isLoggedIn && (
        <React.Fragment>
          <div className="nav-menu-user-avatar" onClick={onToggleMenu}>
            <Avatar avatarSize="medium" />
          </div>
          <MenuContainer>
            <Menu
              isMenuOpen={isMenuOpen}
              items={[
                <MenuItemHeader key="header" email={email} name={name} />,
                <MenuItem
                  key="account-settings"
                  onClick={() => {
                    onRedirect(routes.settings);
                    onToggleMenu();
                  }}
                  onNavigate={() => {}}
                  text="アカウント設定"
                />,
                <MenuItem
                  key="logout"
                  onClick={() => {
                    handleLogout();
                    onToggleMenu();
                  }}
                  onNavigate={() => {}}
                  text="ログアウト"
                />,
              ]}
              placement="right-end"
              onMenuOpenUpdate={function Ua() {}}
              onNavigate={function Ua() {}}
              size="wide"
              anchorToClassName={'nav-menu-user-avatar'}
            />
          </MenuContainer>
        </React.Fragment>
      )}
    </React.Fragment>
  );
};
