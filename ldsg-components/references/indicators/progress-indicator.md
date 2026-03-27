# Progress Indicator

- Family: `indicators`
- Source: https://designsystem.line.me/LDSG/components/indicators/progress-indicator-en
- Source slug: `/LDSG/components/indicators/progress-indicator-en`

## Summary

A progress indicator shows users the progress of an upload or download in real time.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Progress_Indicator_01_c17a5a8251.png)

- Track

- Indicator

## Element Patterns and Types

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Progress_Indicator_02_1596c0b22e.png)

Two types are available: linear and circular.
Use an appropriate type depending on the context and components that are used with the indicator.

### Linear Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Progress_Indicator_03_ba49386755.png)

You can display the loading status in a linear indicator.
Use determinate and indeterminate types to show the progress and status of loading.

| Type | Description |
| --- | --- |
| Determinate | Determinate-type indicators show the progress from 0% to 100%. |
| Indeterminate | Indeterminate-type indicators do not show the percentage, but keeps running until loading is complete. |

##### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Progress_Indicator_04_0c3b1f2ddc.png)

Available in three states depending on the progress.

| States | Description |
| --- | --- |
| Before Progress | Before loading starts, no indicators are displayed. / Only available in the determinate type. |
| In Progress (Default) | Loading is in progress. |
| Error | Loading stopped due to an error. |

### Circular Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Progress_Indicator_05_64265ebde1.png)

You can display the loading status in a circular indicator.
Only the indeterminate type, which does not show when it will be completed, is available.

##### Size

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Progress_Indicator_06_59c07ebbeb.png)

Available in four sizes.
Choose an appropriate size depending on the context.

| Type | Value | | | |
| --- | --- | --- | --- | --- |
| Size | XS(20) | S(26) | M(40) | L(52) |

## Behavior

### Linear Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/Progress_Indicator_03_a7b90d65f7.gif)

### Circular Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Progress_Indicator_06_59af9697f5.gif)

## Usage

### Linear Type

##### File Download

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Progress_Indicator_07_fc524a7ab7.png)

- Use this to indicate the file download status.

- You can place it above the dimmer (in a pop-up) or within a page.

##### Page Loading

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/Progress_Indicator_08_6389d55497.gif)

- Use this at the lower side of a top navigation element when loading a page.

- You can also use it with a skeleton pattern.

- See [Skeleton Behavior](https://designsystem.line.me/LDSG/components/contents/skeleton-en)

### Circular Type

##### Page Loading

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/Progress_Indicator_09_802154645b.gif)

- Use a circular type when you cannot use a skeleton.

##### Component Loading Status

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/Progress_Indicator_10_24d1419ee4.gif)

- Use this to show a loading status for a specific component.

## Design Specs

### Linear Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Progress_Indicator_11_04f6b9580f.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Track | Size / Width: Changeable / Default: 100% / Height: Unchangeable / Color: Changeable / Default: ldsg-color-gray-200 |
| 2 | Indicator | Size / Width: Unchangeable / Height: Unchangeable / Color: Changeable / ldsg-color-brand-primary |

### Circular Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Progress_Indicator_12_65ac9ced80.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Indicator | Size / XS (20) / S(26) / M(40) / L(52) / Border Width: Unchangeable / XS (20) : 2.5px / S(26) : 3px / M(40) : 3px / L(52) : 5px / Color: Changeable / Default: ldsg-color-white |
