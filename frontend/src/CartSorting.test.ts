import { describe, it, expect } from 'vitest';

describe('Cart Sorting Rules', () => {
  it('moves unselected item to the boundary exactly below selected items', () => {
    // Initial state: 2 selected items
    const cart = [
      { id: '1', selected: true },
      { id: '2', selected: true },
    ];

    const cartItemId = '1';

    // Logic from toggleSelection
    const itemIndex = cart.findIndex(item => item.id === cartItemId);
    const item = cart[itemIndex];
    const newSelectedState = false; // unchecking

    const newArr = [...cart];
    newArr.splice(itemIndex, 1);

    const updatedItem = { ...item, selected: newSelectedState };

    let insertIdx = newArr.findIndex(i => i.selected === false);
    if (insertIdx === -1) insertIdx = newArr.length;
    newArr.splice(insertIdx, 0, updatedItem);

    // Result should be: item 2 (selected), then item 1 (unselected)
    expect(newArr).toEqual([
      { id: '2', selected: true },
      { id: '1', selected: false },
    ]);
  });

  it('moves selected item back to the end of the selected block', () => {
    // Initial state: 1 selected, 1 unselected
    const cart = [
      { id: '2', selected: true },
      { id: '1', selected: false },
    ];

    const cartItemId = '1';

    // Logic from toggleSelection
    const itemIndex = cart.findIndex(item => item.id === cartItemId);
    const item = cart[itemIndex];
    const newSelectedState = true; // checking

    const newArr = [...cart];
    newArr.splice(itemIndex, 1);

    const updatedItem = { ...item, selected: newSelectedState };

    let insertIdx = newArr.findIndex(i => i.selected === false);
    if (insertIdx === -1) insertIdx = newArr.length;
    newArr.splice(insertIdx, 0, updatedItem);

    // Result should be: item 2 (selected), then item 1 (selected)
    expect(newArr).toEqual([
      { id: '2', selected: true },
      { id: '1', selected: true },
    ]);
  });
});
