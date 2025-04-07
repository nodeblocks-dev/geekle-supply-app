import './styles.css';

import {SideNavigation} from '@nodeblocks/frontend-side-navigation-block';

import {routes} from '../../routes';

export type AsideBarProps = {
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
};

export const AsideBar = ({isMenuOpen, onMenuOpen}: AsideBarProps) => {
  return (
    <SideNavigation isFloating={false} isMenuOpen={isMenuOpen} setIsMenuOpen={onMenuOpen} backgroundColor="tertiary">
      <SideNavigation.Items>
        <a className="side-navigation-item" href={routes.products}>
          <span className="material-symbols-outlined">person</span>
          <span className="nbb-hidden-when-closed">求人</span>
        </a>
        <a className="side-navigation-item" href={routes.products}>
          <span className="material-symbols-outlined">front_hand</span>
          <span className="nbb-hidden-when-closed">応募</span>
        </a>
        <a className="side-navigation-item" href={routes.products}>
          <span className="material-symbols-outlined">mail</span>
          <span className="nbb-hidden-when-closed">メッセージ</span>
        </a>
        <a className="side-navigation-item" target="_blank" href={routes.myOrganization}>
          <span className="material-symbols-outlined">maps_home_work</span>
          <span className="nbb-hidden-when-closed">会社情報</span>
        </a>
        <a className="side-navigation-item" href={routes.products}>
          <span className="material-symbols-outlined">payments</span>
          <span className="nbb-hidden-when-closed">請求・支払い管理</span>
        </a>
        <a className="side-navigation-item" href={routes.products}>
          <span className="material-symbols-outlined">person</span>
          <span className="nbb-hidden-when-closed">メンバー</span>
        </a>
      </SideNavigation.Items>
    </SideNavigation>
  );
};
