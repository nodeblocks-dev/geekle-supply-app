import {Button, Icon, Spacing, Typography} from '@basaldev/blocks-frontend-framework';
import {DescriptionDetailBlock} from '@nodeblocks/frontend-view-organization-block';

export type HeaderBlockProps = {
  onViewOrganization: () => void;
  onEditOrganization: () => void;
};

export const HeaderBlock = ({onViewOrganization, onEditOrganization}: HeaderBlockProps) => {
  return (
    <div className="organization-header-container nbb-corp-details">
      <div>
        <Typography weight="bold" size="2XL" type="heading">
          会社情報
        </Typography>
      </div>
      <div className="organization-header-button-container">
        <Button size="S" fill="fill0" icon="maps_home_work" onClick={onViewOrganization}>
          会社情報ページを確認
        </Button>
        <Button size="S" fill="fill" onClick={onEditOrganization}>
          編集
        </Button>
      </div>
    </div>
  );
};

type IOrganizationLogoBlockProps = {
  logoUri?: string;
};
export const OrganizationLogoBlock = ({logoUri}: IOrganizationLogoBlockProps) => {
  return (
    <DescriptionDetailBlock
      value={
        <Spacing gapSize="none" className="nbb-corp-details" direction="row">
          <Typography className="nbb-corp-tag" weight="bold">
            ロゴ
          </Typography>
          <Typography className="nbb-corp-value">
            {logoUri ? <img className="nbb-logo-image" src={logoUri} /> : '未登録'}
          </Typography>
        </Spacing>
      }
    />
  );
};

type IOrganizationNameBlockProps = {
  name?: string;
  iconUri?: string;
};

export const OrganizationNameBlock = ({name, iconUri}: IOrganizationNameBlockProps) => {
  return (
    <DescriptionDetailBlock
      value={
        <Spacing gapSize="none" className="nbb-corp-details" direction="row">
          <Typography className="nbb-corp-tag" weight="bold">
            会社名
          </Typography>
          <Typography className="nbb-corp-value">
            <span className="nbb-icon-container">
              {iconUri ? (
                <img className="nbb-icon-image" src={iconUri} />
              ) : (
                <Icon icon="business" color="surface-primary" />
              )}
            </span>
            {name || '-'}
          </Typography>
        </Spacing>
      }
    />
  );
};
