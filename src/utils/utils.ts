/**
 * Проверяет, можно ли установить новое значение в поле ввода
 * Разрешены: цифры, + - * / ( ) . и пробелы
 */
export const isValidInput = (value: string): boolean => {
  // Разрешённые символы: 0-9, + - * / ( ) . и пробел
  // Экранируем минус в середине диапазона как \-
  const regex = /^[0-9+\-*/().\s]*$/;
  return regex.test(value);
};

/**
 * Проверяет, можно ли вставить или ввести новый символ,
 * учитывая текущее значение и предполагаемое новое
 *
 * Полезно для onChange, когда нужно решить — обновлять state или нет
 */
export const allowInput = (currentValue: string, newValue: string): boolean => {
  // Если новое значение пустое — разрешаем
  if (newValue === '') return true;

  return isValidInput(newValue);
};