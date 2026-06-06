import React from 'react';
import BpkButton from '@skyscanner/backpack-web/bpk-component-button';
import BpkText from '@skyscanner/backpack-web/bpk-component-text';
import BpkCalendar, { withCalendarState } from 'bpk-component-calendar';

import { cssModules } from '@skyscanner/backpack-web/bpk-react-utils';

import STYLES from './App.scss';

const getClassName = cssModules(STYLES);

// Let Backpack handle all the internal date formatting and grid math automatically!
const CalendarWithState = withCalendarState(BpkCalendar);

const formatDateFull = (date) => date.toDateString();
const formatMonth = (date) => 
  date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

const daysOfWeek = [
  { name: 'Sunday', nameShort: 'Sun' },
  { name: 'Monday', nameShort: 'Mon' },
  { name: 'Tuesday', nameShort: 'Tue' },
  { name: 'Wednesday', nameShort: 'Wed' },
  { name: 'Thursday', nameShort: 'Thu' },
  { name: 'Friday', nameShort: 'Fri' },
  { name: 'Saturday', nameShort: 'Sat' },
];

const App = () => (
  <div className={getClassName('App')}>
    <header className={getClassName('App__header')}>
      <div className={getClassName('App__header-inner')}>
        <BpkText tagName="h1" textStyle="xxl" className={getClassName('App__heading')}>
          Flight Schedule
        </BpkText>
      </div>
    </header>
    <main className={getClassName('App__main')}>
      
      {/* Self-managing state calendar component */}
      <div className={getClassName('App__calendar-container')}>
        <CalendarWithState
          id="calendar"
          formatMonth={formatMonth}
          formatDateFull={formatDateFull}
          daysOfWeek={daysOfWeek}
          weekStartsOn={0}
          changeMonth={() => null}
          onDateSelect={() => null}
        />
      </div>
      
      <BpkButton onClick={() => alert('It works!')}>Continue</BpkButton>
    </main>
  </div>
);

export default App;