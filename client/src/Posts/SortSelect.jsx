import React from 'react';
import Select from 'react-select';

const options = [
  { value: 'title-asc', label: 'Title(A-Z)' },
   { value: 'title-desc', label: 'Title(Z-A)' },
  { value: 'date-desc', label: 'newest first' },
  { value: 'date-asc', label: 'oldest first' }
];

export default function SortSelect({ selectedSort, onChangeSort }) {
  return (
    <div style={{ width: 200, margin: 'auto' }}>
      <Select
        value={options.find(o => o.value === selectedSort)}
        onChange={option => {
          onChangeSort(option.value);
        }}
        options={options}
        isClearable={false}
        isSearchable={false}
        placeholder="Sort by..."
      />
    </div>
  );
}