import './styles.css';

import {SideNavigation} from '@nodeblocks/frontend-side-navigation-block';

import {links} from '../../constants';
import {routes} from '../../routes';

export type AsideBarProps = {
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
};

export const AsideBar = ({isMenuOpen, onMenuOpen}: AsideBarProps) => {
  return (
    <SideNavigation isFloating={false} isMenuOpen={isMenuOpen} setIsMenuOpen={onMenuOpen} backgroundColor="tertiary">
      <SideNavigation.Items>
        <a className="side-navigation-item" href={routes.applications}>
          <span className="material-symbols-outlined">approval</span>
          <span className="nbb-hidden-when-closed"> 利用申請</span>
        </a>
        <a className="side-navigation-item" href={routes.organizations}>
          <span className="material-symbols-outlined">maps_home_work</span>
          <span className="nbb-hidden-when-closed"> 企業</span>
        </a>
        <a className="side-navigation-item" href={routes.users}>
          <span className="material-symbols-outlined">computer</span>
          <span className="nbb-hidden-when-closed"> ユーザー</span>
        </a>
        <a className="side-navigation-item" target="_blank" href={links.stripe}>
          <span className="material-symbols-outlined">payments</span>
          <span className="nbb-hidden-when-closed"> 請求</span>
        </a>
        <a className="side-navigation-item" href={routes.members}>
          <span className="material-symbols-outlined">person</span>
          <span className="nbb-hidden-when-closed"> メンバー</span>
        </a>
      </SideNavigation.Items>
    </SideNavigation>
  );
};
