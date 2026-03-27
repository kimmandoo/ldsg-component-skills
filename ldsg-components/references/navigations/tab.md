# Tab

- Family: `navigations`
- Source: https://designsystem.line.me/LDSG/components/navigations/tab-en
- Source slug: `/LDSG/components/navigations/tab-en`

## Summary

Tabs are components for exploring subordinate screens, which are used for the local navigation of the screen. Flexible and Fixed tabs are provided.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_01_266aec9d6b.png)

1. Tab Item
1-1. Tab Item Container
1-2. Tab Item Label
1-3. Selected Tab Indicator
1-4. Notification Badge
2. Tab Container
3. Tab Expand Button (Optional)
4. Divider

## Element Patterns and Types

### Flexible Tab

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_02_ca2a1a9e41.png)

| Margin | M (12) | S (8) |
| --- | --- | --- |
| Underline | M (2) | S (1) |
| Expand Button | True | False |

### Margin

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_03_b293acaf66.png)

You can adjust the text and text space of the tab item. The number in parentheses indicates the space between texts.

### Underline

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_04_614b7cf44b.png)

Users can adjust the width of the underline. M (2px) and S (1px) are available for the width.

### Expand Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_05_73eb94f2cd.png)

You can select whether to expose the Expand button on the right.

### Fixed Tab

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_06_e2091fb5bb.png)

| Number of Items | 2 Items | 3 Items | 4 Items |
| --- | --- | --- | --- |
| Side Margin | Default (16) | None (0) | |

### Number of Items

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_07_c6ea83e616.png)

You can select the number of tab items to provide. A minimum of two to a maximum of four tab items may be used. Consider using a flexible tab if there will be four or more tab items.

### Side Margin

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_08_1026733c5e.png)

You can select whether to use the left and right margins. The margins are set as 16 pixels by default, and the tabs can occupy 100% of the screen width if the margins are set as "None".

## Behavior

### Move between Tabs

##### Move by Selecting a Tab Item

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_09_63600a5a3d.gif)

##### Swipe through The Content Area (Optional)

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_10_e5bbde9274.gif)

You can horizontally swipe the content area to switch between tabs. It is an optional feature that is not provided by default.

### Scroll Tab Area - Flexible Tab Only

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_11_6c6e7561d3.gif)

It is provided in a flexible tab when the tab item exceeds the screen width.

### Auto Scroll - Flexible Tab Only

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_12_973058d867.gif)

When a tab on the right from the center of the screen is selected, the selected tab moves to the center of the screen and the subordinate screen for the tab will be displayed.

##### Scrollspy (Optional)

It allows you to scroll through the tabs instead of moving the page. Scrollspy is an optional feature and navigation between the pages on the tabs is not available when this feature is used. To use this interaction, see the Scrollspy document.

### Open Expanded Tab - Flexible Tab Only

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_13_2a20f3c183.gif)

You can tab the Expand Tab List button to display the expanded tab list. On the expanded tab list, you can tab the dimmed area or select Collapse Tab List to return to the previous page. For detailed information, see the [Expanded Tab List](https://designsystem.line.me/LDSG/components/navigations/tabs/expanded-tab-list-en) document.

## Usage

### Flexible Tab

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_14_4ddcc90077.png)

The flexible tab allows for the width change while maintaining the padding values. The space between tab items is 0, and the position values of the preceding items will change according to the width of the tab item. There is no limitation to the number of items.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_15_497de1c2b2.gif)

If the width of the tab items exceed the screen width, you can optionally select the horizontal scrolling. Scrolling does not work if the tab item width is smaller than the screen width.

## Do / Don't

### Caution

If there are horizontally scrollable components on the screen, use of the scrolling feature on the tabs is not recommended.

![Caution](/static/6df4d4923c1aa61607367e9820f78438/tabs_16_1a360d9f93.gif)

### Fixed Tab

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_17_f56b0e5eef.png)

A minimum of two to a maximum of four tab items may be used. Consider using a flexible tab if there will be an imbalance between the items due to the difference in text lengths.

## Child Items

### Tab Items

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_18_396666d9cd.png)

| Option | Value | | | Description |
| --- | --- | --- | --- | --- |
| Padding | S (8) | M (12) | | You can select the value for the padding between the text and the container. / S (8) is provided by default. / This default padding is available only with flexible tabs. |
| Underline | S (1) | M (2) | None | You can select the width of the bottom bar. / M (2) is provided by default. |
| States | Selected | Unselected | | You can select a state. / Only one of the tabs can be set as "Selected". |
| Badge | True | False | | You can select whether to use a badge. |

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tabs_19_b8cc704a4b.png)

| Normal | Opacity: 100% |
| --- | --- |
| Hover | Opacity: 70% |
| Pressed | Opacity: 50% |
