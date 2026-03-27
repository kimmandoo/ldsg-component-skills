# Tab - Expanded Tab List

- Family: `navigations`
- Source: https://designsystem.line.me/LDSG/components/navigations/tab-expanded-tab-list-en
- Source slug: `/LDSG/components/navigations/tab-expanded-tab-list-en`

## Summary

The expanded tab list is a component that allows for viewing of numerous tab items at a glance. This element is used as a pair with a flexible tab element, and cannot be used alone.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/expanded_tabs_01_c38cdae1f1.png)

- Container

- Expanded Tab List Item

- Title

- Collapse Button

## States - Expanded Tab List Items

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/expanded_tabs_02_668b0e8e18.png)

The Selected and Unselected states are available and the selection states cannot be duplicated.

## Behavior

### Open Extension Tab List

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/expanded_tabs_03_25d24c66ce.gif)

Users can use the expand button on the flexible tab to open a component.

### Close Extension Tab List

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/expanded_tabs_04_f7cdd098f6.gif)

Users can tap the collapse button or the dimmed area at the bottom to close a component.

### Moving Tabs

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/expanded_tabs_05_3b98556f51.gif)

When a list item is selected, the expanded tab list is closed and the selected tab is focused. The position of the focused tab is decided according to the flexible tab focusing rules.

## Usage

## Do / Don't

### Don't

Do not use the expanded tab if there are only a small number of tabs.

![Don't](/static/f877be216b8ba4e78cd06640d6e896a0/expanded_tabs_06_4be387adb2.gif)

## Sizing

### Height

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/expanded_tabs_07_41aab47ba7.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Tab Area | Height: Flexible |
| 2 | List Area | Height: Unchangeable (Fixed) |
| 3 | Dimmed Area | Minimun Height: 78 |
| 4 | Home Indicator (Safe Area) | |

### Width

##### Item Rows and Column

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/expanded_tabs_08_08d7195424.png)

The container becomes larger or smaller according to the text length. The space between the items has a fixed value (12), and the space between rows increases as the container becomes larger.

| | Element | Properties |
| --- | --- | --- |
| 1 | Padding | Value: Unchageable / Left&Right Padding: 20 |
| 2 | Margin Between Items | Value: Unchageable / Gap: 8 |
| 3 | Margin Between Rows | Value: Unchageable / Gap: 12 |

##### Container Size and Break Rows

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/expanded_tabs_09_890cfcd2db.png)

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/expanded_tabs_10_f408bf18bf.png)

The left and right margins of a container are fixed (16), and one of the items will be sent to the next row when the row becomes longer.

| | Element | Properties |
| --- | --- | --- |
| 1 | Padding | Value: 16, Unchangeable |
| 2 | Content Area Width | Flexible / Screen Width - Paddings |
