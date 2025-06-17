import {
  Button,
  ButtonProps,
  InputDate,
  InputDateProps,
  InputText,
  InputTextProps,
  Select,
  SelectProps,
  Typography,
} from '@basaldev/blocks-frontend-framework';
import {ReactNode, useRef} from 'react';

import {MIN_IMAGE_WIDTH} from '../../constants';
type FileProps = {
  label: string;
  url: string;
  onChange: (file: File[]) => void;
  buttonLabel: string;
  size?: 'small' | 'large';
};
export function Image(props: {fieldOptions: FileProps}) {
  const ref = useRef<HTMLInputElement>(null);

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    props.fieldOptions.onChange(Array.from(e.target.files || []));
    ref.current!.value = '';
  }

  const handleClick = () => {
    ref.current?.click();
  };

  return (
    <div className="image-block-container">
      <div className="image-info">
        <Typography weight="bold" size="S" color="mid-emphasis">
          {props.fieldOptions.label || 'Label'}
        </Typography>
        {props.fieldOptions.url ? (
          <img src={props.fieldOptions.url} className={props.fieldOptions.size} alt="icon" />
        ) : (
          <Typography size="M" color="low-emphasis">
            未登録
          </Typography>
        )}
      </div>
      <input ref={ref} hidden type="file" accept="image/*" onChange={onChange} />
      <Button size="XS" onClick={handleClick}>
        {props.fieldOptions.buttonLabel || 'Button'}
      </Button>
    </div>
  );
}

export function CompanyName(props: {fieldOptions: InputTextProps}) {
  return (
    <div className="company-name-block">
      <Typography weight="bold" size="L" type="heading">
        会社名
      </Typography>
      <Typography>{props.fieldOptions.defaultValue}</Typography>
    </div>
  );
}

export function IndustryCategory(props: {fieldOptions: SelectProps}) {
  return <Select {...props.fieldOptions} />;
}

export function Industry(props: {fieldOptions: SelectProps}) {
  return <Select {...props.fieldOptions} />;
}
export function HomePageUrl(props: {fieldOptions: InputTextProps}) {
  return <InputText {...props.fieldOptions} />;
}
export function CustomDescription(props: {fieldOptions: InputTextProps}) {
  return <InputText {...props.fieldOptions} inputType="multiline" />;
}

export function CustomSummary(props: {fieldOptions: InputTextProps}) {
  return <InputText {...props.fieldOptions} inputType="multiline" />;
}

export function EstablishmentDate(props: {fieldOptions: InputDateProps}) {
  return (
    <InputDate
      {...props.fieldOptions}
      datePicker="manual"
      maxDate={new Date().toISOString().split('T')[0]}
      showTodayButton={false}
    />
  );
}

export function RepresentativePersonName(props: {fieldOptions: InputTextProps}) {
  return <InputText {...props.fieldOptions} />;
}

type ICompanyInformation = {
  PostCode: InputTextProps;
  Prefecture: SelectProps;
  City: InputTextProps;
  TownAddress: InputTextProps;
  RepresentativeContact: InputTextProps;
  CompanyCapital: SelectProps;
  CompanySize: SelectProps;
};

export const CompanyInformation = ({
  fieldOptions: {PostCode, Prefecture, City, TownAddress, RepresentativeContact, CompanyCapital, CompanySize},
}: {
  fieldOptions: ICompanyInformation;
}) => {
  return (
    <div className="company-information-block">
      <Typography color="low-emphasis" className="company-image-info" weight="regular" size="S">
        アイコンとロゴには横幅{MIN_IMAGE_WIDTH}px以上の画像を設定してください {'\n'}
        ファイル形式：JPG、PNG、SVG（最大1MB）
      </Typography>
      <Typography weight="bold" size="L" type="heading">
        本社所在地
      </Typography>
      <InputText {...PostCode} />

      <Select {...Prefecture} />

      <InputText {...City} />

      <InputText {...TownAddress} />

      <InputText {...RepresentativeContact} />

      <Select {...CompanyCapital} />

      <Select {...CompanySize} />
    </div>
  );
};

type SubmitButtonProps = Omit<ButtonProps, 'children' | 'isDisabled'> & {
  children?: ReactNode;
  label?: ReactNode;
  isDisabled?: boolean;
};

const CustomSubmitButton = (props: SubmitButtonProps) => (
  <Button isDisabled={false} fill={'fill'} width={'full'} type="submit" textEmphasis={true} {...props}>
    {props.label}
  </Button>
);

type ElevationProps = {
  children: React.ReactNode;
};

const Elevation = ({children}: ElevationProps) => {
  return <div className="elevation">{children}</div>;
};

export const ElevatedButton = (props: SubmitButtonProps) => {
  return (
    <Elevation>
      <CustomSubmitButton {...props} />
    </Elevation>
  );
};
