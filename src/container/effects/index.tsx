import {useEffect} from 'react';

import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {Toast} from '../../types/common';

type EffectsProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};
export function Effects({state, middleware}: EffectsProps) {
  const errors = state.errors;

  useEffect(() => {
    if (errors.length > 0) {
      //todo: fix type error
      //@ts-expect-error bad response typing
      const notFoundError = errors.find(({error}) => error?.response?.data?.code === 'not_found');
      if (notFoundError) {
        middleware.redirect(routes.notFound);
      }
    }
  }, [errors, middleware]);

  return <></>;
}
