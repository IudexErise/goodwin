import { AccountAction, AccountActionTypes, AccountData } from './types';

export function accountReducer(
  account: AccountData,
  { type, payload }: AccountAction
): AccountData {
  switch (type) {
    case AccountActionTypes.CLEAR: {
      return {};
    }
    case AccountActionTypes.SET_SESSION: {
      return {
        ...account,
        session: payload.session,
      };
    }
    case AccountActionTypes.SET_USER: {
      return {
        ...account,
        user: payload.user,
      };
    }
    default: {
      throw Error('Unknown action for account: ' + type);
    }
  }
}
