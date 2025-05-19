import './styles.css';

import {Footer as FooterBlock} from '@nodeblocks/frontend-footer-block';

import logo from '../../assets/logo.svg';

export const Footer = () => {
  return (
    <FooterBlock className="footer" logoSrc={logo} copyright={`© ${new Date().getFullYear()} Geekle`} items={[]} />
  );
};
