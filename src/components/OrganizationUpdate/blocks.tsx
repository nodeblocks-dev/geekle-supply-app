import {
  InputDate,
  InputDateProps,
  InputTextProps,
  Select,
  SelectProps,
  Typography,
} from '@basaldev/blocks-frontend-framework';

export function CompanyName(props: {fieldOptions: InputTextProps}) {
  return (
    <div className="company-name-block">
      <Typography weight="bold" size="S" type="heading">
        会社名
      </Typography>
      <Typography>{props.fieldOptions.defaultValue}</Typography>
    </div>
  );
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

export function IndustryCategory(props: {fieldOptions: SelectProps}) {
  return <Select {...props.fieldOptions} />;
}

export function Industry(props: {fieldOptions: SelectProps}) {
  return <Select {...props.fieldOptions} />;
}
