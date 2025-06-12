import {useState} from 'react';

import {ModalType} from '../../components/Settings';
import {errorMessages, successMessages} from '../../constants';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {
  validateEmail,
  validateEmailOnBlur,
  validateEmailOnChange,
  validateLoginPassword,
  validateName,
  validatePassword,
  validatePhoneNumber,
  ValidationResult,
} from '../../utils/validation';
import {PageResult} from '../types';
import {SettingsPageResultData, UserSettingField, UserSettingFields} from './types';

const validatorMap: Record<keyof Omit<UserSettingFields, 'repeatPassword'>, (value: string) => ValidationResult> = {
  name: validateName,
  email: validateEmailOnChange,
  phone: validatePhoneNumber,
  password: validateLoginPassword,
  newPassword: validatePassword,
};

export const useSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<SettingsPageResultData> => {
  const [isModalOpen, setIsModalOpen] = useState<ModalType | undefined>(undefined);
  const [modalValue, setModalValue] = useState('');

  const user = state.loggedInUser;

  const [data, setData] = useState<UserSettingFields>({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phoneNumber ?? '',
    password: '',
    newPassword: '',
    repeatPassword: '',
  });
  const [errors, setErrors] = useState<Record<UserSettingField, string>>({
    name: '',
    email: '',
    phone: '',
    password: '',
    newPassword: '',
    repeatPassword: '',
  });
  const [showPassword, setShowPassword] = useState({
    password: false,
    newPassword: false,
    repeatPassword: false,
  });

  if (!user) {
    return {
      type: 'render',
      data: {
        isLoading: true,
      },
    };
  }

  const onNameChange = async (name: string) => {
    const validationResult = validateName(name);
    if (!validationResult.isValid) {
      toast.error(validationResult.errorMessage || '');
      return;
    }
    const res = await middleware.onUpdateUser({
      name: name,
    });
    if (res.ok) {
      toast.success(successMessages.NAME_CHANGED);
      return;
    }
    toast.error(errorMessages.ERROR_NAME_CHANGE);
  };

  const onEmailChange = async (email: string) => {
    const validationResult = validateEmail(email);
    if (!validationResult.isValid) {
      toast.error(validationResult.errorMessage || '');
      return;
    }
    const res = await middleware.onChangeEmail(email);
    if (res.ok) {
      toast.success(successMessages.EMAIL_CHANGED);
      return;
    }
    toast.error(errorMessages.ERROR_EMAIL_CHANGE);
  };

  const onPhoneChange = async (phone: string) => {
    const validationResult = validatePhoneNumber(phone);
    if (!validationResult.isValid) {
      toast.error(validationResult.errorMessage || '');
      return;
    }
    const res = await middleware.onUpdateUser({
      phoneNumber: phone,
    });
    if (res.ok) {
      toast.success(successMessages.PHONE_CHANGED);
      return;
    }
    toast.error(errorMessages.ERROR_PHONE_CHANGE);
  };

  const onPasswordChange = async (password: string, newPassword: string, repeatPassword: string) => {
    const validationResult = validatePassword(newPassword, repeatPassword);
    if (!validationResult.isValid) {
      toast.error(validationResult.errorMessage || '');
      return;
    }
    const res = await middleware.onChangePassword({
      id: user.id,
      newPassword: newPassword,
      password: password,
    });
    if (res.ok) {
      toast.success(successMessages.PASSWORD_CHANGED);
      return;
    }
    toast.error(errorMessages.ERROR_PASSWORD_CHANGE);
  };

  const handleOpenModal = (modalType: ModalType) => {
    if (modalType === 'phone') setModalValue(user.phoneNumber ?? '');
    if (modalType === 'email') setModalValue(user.email ?? '');
    if (modalType === 'name') setModalValue(user.name ?? '');
    setIsModalOpen(modalType);
  };

  const handleCloseModal = () => {
    setShowPassword({
      password: false,
      newPassword: false,
      repeatPassword: false,
    });
    setIsModalOpen(undefined);
  };

  const onInputChange = (name: UserSettingField) => (value: string) => {
    setData(prev => ({...prev, [name]: value}));

    if (name === 'repeatPassword') {
      const validationResult = validatePassword(value, data.newPassword);
      if (!validationResult.isValid) {
        setErrors(prev => ({...prev, [name]: validationResult.errorMessage || ''}));
        return;
      }
      setErrors(prev => ({...prev, [name]: ''}));
      return;
    }

    const validationResult = validatorMap[name](value);
    if (!validationResult.isValid) {
      setErrors(prev => ({...prev, [name]: validationResult.errorMessage || ''}));
      return;
    }
    setErrors(prev => ({...prev, [name]: ''}));
  };

  const validateInputOnBlur = (value: string, name: string) => {
    let errorMessage = '';

    if (name === 'email') {
      const validationResult = validateEmailOnBlur(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    return errorMessage;
  };

  const onShowPassword = (type: 'password' | 'newPassword' | 'repeatPassword') => {
    if (type === 'password') setShowPassword(({password, ...rest}) => ({...rest, password: !password}));
    if (type === 'newPassword') setShowPassword(({newPassword, ...rest}) => ({...rest, newPassword: !newPassword}));
    if (type === 'repeatPassword')
      setShowPassword(({repeatPassword, ...rest}) => ({...rest, repeatPassword: !repeatPassword}));
  };

  const onInputBlur = ({target: {name, value}}: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const errorMessage = validateInputOnBlur(value, name);
    setErrors({...errors, [name]: errorMessage});
  };

  return {
    type: 'render',
    data: {
      isLoading: false,
      user,
      onNameChange,
      onEmailChange,
      onPhoneChange,
      onPasswordChange,
      data,
      errors,
      onInputChange,
      isModalOpen,
      handleCloseModal,
      handleOpenModal,
      defaultModalValue: modalValue,
      showPassword,
      onShowPassword,
      onInputBlur,
    },
  };
};
