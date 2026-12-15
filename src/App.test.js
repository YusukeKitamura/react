import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import rootReducer from './reducers';
import App from './components/App';

test('adds a todo to the list', () => {
  const store = createStore(rootReducer);
  const { getByRole, getByText } = render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  fireEvent.change(getByRole('textbox'), { target: { value: 'Buy milk' } });
  fireEvent.click(getByText('Add Todo'));

  expect(getByText('Buy milk')).toBeInTheDocument();
});
