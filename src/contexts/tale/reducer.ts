import { TaleAction, TaleActionTypes, TaleData } from './types';

export function taleReducer(
  tale: TaleData,
  { type, payload }: TaleAction
): TaleData {
  switch (type) {
    case TaleActionTypes.CLEAR: {
      return {};
    }
    case TaleActionTypes.SET_TALE: {
      return {
        ...tale,
        selectedTale: payload.selectedTale,
      };
    }
    default: {
      throw Error('Unknown action for tale: ' + type);
    }
  }
}
