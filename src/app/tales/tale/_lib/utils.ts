import { TaleParams } from '../../_lib/taleParamsList';

/**
 * Утилита, для получения рандомного значения
 */
const randomParam = (params: TaleParams[]) => {
  const slideParams = params[Math.floor(Math.random() * params.length)];

  const randomValue =
    slideParams.slideParams[
      Math.floor(Math.random() * slideParams.slideParams.length)
    ].value;

  return randomValue;
};

/**
 * Возвращает рандомное или определенное значение параметра для промпта
 */
export const getPromtParam = (param: string, params: TaleParams[]) =>
  param === 'Случайно' ? randomParam(params) : param;

/**
 * Запрос в ChatGPT для генерирования сказки на
 * основе переданных параметров.
 *
 * @param character Персонаж сказки (девочка, мальчик, эльф и тд)
 * @param heroName Имя главного героя сказки
 * @param story База для сказки (Алладин, Золушка и тд)
 * @returns string
 */
export const getPrompt = (
  character: string,
  heroName: string,
  story: string
) => {
  return `
    Придумай сказку по параметрам:
    - ${character} по имени ${heroName}
    - для детей в возрасте от 4 лет
    - по мотивам сказки ${story}

    ОБЯЗАТЕЛЬНЫЕ УСЛОВИЯ:
    - придумай сказке название
    - учитывай гендерность
    - подели сказку на 3 главы
    - в каждой главе должно быть не меньше 250 слов на русском (самое важное условие)
    - после всех глав, обязательно, напиши мораль этой сказки, которую поймут дети
    - сказка должна быть на русском языке

    Дай ответ в формате json,
    где 
    taleName - название сказки,
    synopsis - краткое описание созданной тобой сказки,
    moral - мораль сказки,
    chaptersTitle - массив строк с названием каждой главы сказки, 
    chaptersText - массив строк с текстом каждой главы сказки, 
    в каждом элементе массивов chaptersText и chaptersTitle НЕ МОЖЕТ БЫТЬ БОЛЬШЕ 1 ЭЛЕМЕНТА
    JSON должен быть ВАЛИДНЫМ
    если имя содержит неподобащие слова, верни JSON с ключом warning и значением "Ошибка: Вы ввели нецензуное имя персонажа"`;
};
