import styles from '../page.module.scss';

export const TOOLTIPS = [
  {
    text: 'В скором времени вы сможете делиться своими сказками с другими пользователями под этим уникальным именем',
    className: styles.tooltip_profile,
  },
  {
    text: 'Здесь можно изменить аватар вашего профиля',
    className: styles.tooltip_avatar,
  },
  {
    text: 'Здесь можно получить чары для создания и озвучивания сказок',
    className: styles.tooltip_subscription,
  },
];

export const NAME_REGEX = /^[a-zA-Z0-9_-]{2,20}$/;
