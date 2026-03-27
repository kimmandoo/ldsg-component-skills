# Skeleton

- Family: `contents`
- Source: https://designsystem.line.me/LDSG/components/contents/skeleton-en
- Source slug: `/LDSG/components/contents/skeleton-en`

## Summary

Skeletons are used to reduce the perceived load time by showing the virtual locations of the content while loading it.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Skeleton_01_22d6a3343f.png)

- Skeleton Item

## Behavior

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Skeleton_02_7687dffa55.gif)

Use a gradient animation that runs from the top-left to the bottom-right.
* In the LIFF environment, you cannot use a skeleton for the Close button in the upper-right area since it is a native element.

## Usage

You can use skeletons in various environments where content is loaded for different purposes, such as entering a service and moving to another page.
When it is not appropriate to use a skeleton, consider using a progress indicator.

### Entry Service

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Skeleton_03_71d291d573.gif)

Show a rough layout of the page using a skeleton when the user enters a service.

### Page Transition

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Skeleton_04_63d522fdee.gif)

Use a skeleton when the user moves to another page.

## Do / Don't

### Don't

Do not use a skeleton and a progress indicator together.

![Don't](/static/ce10a467e6490067a7c9105be84c4d81/img_ldsg_template_skeleton_05_d03d2ca2f7.png)

## Design Specs

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_Skeleton_06_c02c120ba8.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Width | Can be changed as necessary. |
| 2 | Height | Can be changed as necessary. |
| 3 | Background Color | Unchangeable / ldsg-color-gray-150 |
