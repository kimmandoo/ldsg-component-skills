# Bottom Sheet

- Family: `overlays`
- Source: https://designsystem.line.me/LDSG/components/overlays/bottom-sheet-en
- Source slug: `/LDSG/components/overlays/bottom-sheet-en`

## Summary

Bottom Sheet is fixed at the bottom of the screen and used to provide content or additional description and icons related to the current page.
In addition, it can be used to provide significant feedback to a specific user action or get user confirmation.
Users can focus on a description, option, or confirmation through the bottom sheet.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_01_a48689b543.png)

- Dimmer

- Header Area (Optional)

- Handlebar (Optional)

- Contents Area

- Button Area (Optional)

## Element Patterns and Types

| Element Pattern | Text, Avatar & Image List (Default) | Avatar | Grid | List | Image | Full Image | Custom | Select from 7 types. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dimmer | Modal (Default) | Interactive | | | | | | Select modal type or interactive type. |
| Handlebar | True | False (Default) | | | | | | Choose to use Handlebar or not. |
| Header Area | Normal | Close Only (Default) | Tab Only | Search Only | None | | | Select a type. |
| Button Area | Vertical (Default) | Horizontal | Full Bleed | None | | | | Select a type. |

### Element Pattern

### Connector: LDSG_Bottom-Sheet_02

#### Light

**Menu**
- Element Pattern

- Text (/static/014a050b447fae46c5a7199738bc5d66/01_Text_Botton_Sheet_f8a4c01c05.png)
- Avatar (/static/a3ab4f95a5bca18704dcdae5ff5ad740/02_Avatar_Botton_Sheet_a10d06c0bd.png)
- Grid (/static/e0b0c8fe6ffb8d3b47d1f7c836771c7c/03_Grid_Bottom_Sheet_ce012c441b.png)
- List (/static/47423e5aa83069afa13d5f8e455f140d/04_List_Bottom_Sheet_5afac3b170.png)
- Image (/static/70bac382e336340c6ab133c731f949ef/05_Image_Bottom_Sheet_afe7b8001b.png)
- Banner (/static/1cca3354f6c6353731eafd3166e6e855/06_Banner_Bottom_Sheet_1b0058f32d.png)
- Custom (/static/ba77c6e9fb38aef7064a56b40a819e63/07_Custom_Bottom_Sheet_1fab9a06b4.png)

Seven types of the bottom sheet are available based on the element pattern.

| Element Pattern | Description |
| --- | --- |
| Text | Basic bottom sheet for user confirmation. |
| Avatar | Bottom sheet with an avatar image, mainly used for adding the OA (official account). |
| Grid | Bottom sheet with icons for single selection. |
| List | Bottom sheet with a list of texts or icons for single or multiple selection. |
| Image | Bottom sheet in two ratios with an image, title, and text for feedback on user action or user confirmation. |
| Full Image | Bottom sheet with a full image except for the button area for ad images. |
| Custom | Bottom sheet customizable by users. |

### General

##### Dimmer & Handlebar

### Connector: LDSG_Bottom-Sheet_03

#### Light

**Menu**
- Type
- Handle

**Tab Data**
- Modal (With Dimmer): 0, 1
- Interactive: 2, 3

- With Handle (/static/8481ba32e7de295514701e5f45eb73d5/Modal_With_Dimmer_With_Handle_2ef1aa5814.png)
- Without Handle (/static/81664a620a414aebbac2ed6c9004dbad/Modal_With_Dimmer_Without_Handle_6ebe1dc311.png)
- With Handle (/static/e8543479eb0fabb208191f9f26a00ae6/Interactive_With_Handle_45eff1dfd9.png)
- Without Handle (/static/e02be31fc6cb8bd1a0ef47335736c746/Interactive_Without_Handle_1c8dce7e09.png)

- Modal and interactive types are determined by the use of dimmer.

- Handlebar is used to adjust the layout of the screen in terms of the position.
Handlebar can be selected or unselected for all types of bottom sheets.

| Option Name | Description |
| --- | --- |
| Modal | No other action can take place until the action in the bottom sheet is completed or cancelled. /  Dimmer should be used behind the bottom sheet. |
| Interactive | Unlike the modal type, there can be interaction with the current page. /  Dimmer is not used to view the current page without completing the action in the bottom sheet. |

##### Header Area

##### Normal (Top Navigation)

### Connector: LDSG_Bottom-Sheet_04

#### Light

**Menu**
- Additional Component
- Title
- Title Position

**Tab Data**
- None
- Tap
- Search

- Left (/static/328907e1539a4ab65b2dc3a65d35722f/Normal_None_With_Title_Left_1c514eb8a8.png)
- Center (/static/27cf8f65d102a96dcd4d0ed860976d96/Normal_None_With_Title_Cbeter_5efc1be605.png)
- Left (/static/471048037ab07568e1fd3aa8392fe8e8/Normal_None_Without_Title_Left_a94e4bf649.png)
- Center (/static/f30bbe0c37e85674f95eb7e0c012cb84/Normal_None_Without_Title_Center_a325055e74.png)
- Left (/static/8cb7aed115194532e0e7d826a0297d0d/Tap_With_Title_Left_f796674e0c.png)
- Center (/static/7623ae05ec05aa39332d76b40d92afba/Tap_With_Title_Center_13d59629c9.png)
- Left (/static/9c7b464d5919ea088abaae7a825077d6/Tap_Without_Title_Left_3f14a23454.png)
- Center (/static/3e2bbbea4a5644ba6acec77eb0535993/Tap_Without_Title_Center_89d2b0812b.png)
- Left (/static/916f911b6198a7d29a7d9a97319db4eb/Search_With_Title_Left_8ffaff9a4b.png)
- Center (/static/adc948ae19ad319564f99d3a3a24fbd1/Search_With_Title_Center_ae48b93532.png)
- Left (/static/f74213bbd48cbc19191d617cb023d467/Search_Without_Title_Left_0008b545b2.png)
- Center (/static/844e2343342df6abf40cc3168c9dfea5/Search_Without_Title_Center_17aaad47a6.png)

Choose the position of the title and whether it has a title or not in the header.
Normal type includes Top Navigation by default.
Also, it is optional to include a search or tab option to control the contents area
Refer to [Top Navigation](https://designsystem.line.me/LDSG/components/navigations/top-navigation-en) for more details.

##### Close Only

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_05_60a87be69f.png)

When Close Only is selected, it is optional to include a search or tab option to control the contents area.
Take caution when using the close button as it makes it difficult to close the bottom sheet.
The color of the close button can be freely changed.

##### Tab Only

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_06_643d0b32ec.png)

Choose Tab to control the contents area.

##### Search Only

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_07_e6b69698bd.png)

Choose search to control the contents Area.

##### Button Area

### Connector: LDSG_Bottom-Sheet_09

#### Light

**Menu**
- Element Pattern
- Type
- Home Indicator

**Tab Data**
- Vertical
- Horizontal

- With Home Indicator (/static/cea598e5b918a07dbc698ca6433ff7f3/Vertical_Primary_With_home_indicator_fbedcd83f7.png)
- Without Home Indicator (/static/7d3bb1ed1218f0e05d93ebe42a6aaea6/Vertical_Primary_Without_home_indicator_221b060dca.png)
- With Home Indicator (/static/8bb045522247a07dd64c6289fa0dd561/Vertical_Primary_Outlined_With_home_indicator_449e73f2d4.png)
- Without Home Indicator (/static/db03a2801ab5b5ad063638131c796c8b/Vertical_Primary_Outlined_Without_home_indicator_10355e8fca.png)
- With Home Indicator (/static/5de026ef47b12b4dc5a1683881fd8625/Vertical_Ghost_With_home_indicator_2bec40d9be.png)
- Without Home Indicator (/static/6177384a5c646830aa3c4e79d20baded/Vertical_Ghost_Without_home_indicator_83c78d279c.png)
- With Home Indicator (/static/1e9445be82ff7e033acc4cb7fead6c40/Vertical_Primary_Secondary_Tertiary_With_home_indicator_262a9b3c14.png)
- Without Home Indicator (/static/c79a7842352c879d6a990c3785801783/Vertical_Primary_Secondary_Tertiary_Without_home_indicator_5ec7cc36fa.png)
- With Home Indicator (/static/6b192c74d6b888b52e268f747c3e6346/Horizontal_Contained_Primary_Secondary_With_home_indicator_c662dd449d.png)
- Without Home Indicator (/static/ed3a4ecd6e2d33ae1a3ad2532474709d/Horizontal_Contained_Primary_Secondary_Without_home_indicator_d954447f24.png)
- With Home Indicator (/static/5c4432d21c18d6611f448757b1ee1093/Horizontal_Ghost_Primary_Secondary_With_home_indicator_a76cb02167.png)
- Without Home Indicator (/static/2ddc80b9cdbd504b95e86c3581368c32/Horizontal_Ghost_Primary_Secondary_Without_home_indicator_94e0dba715.png)

- Button area can have horizontal or vertical buttons.

- Vertical buttons grab more attention, and they are recommended for a lot of contents.

- Horizontal buttons are recommended for simpler bottom sheet.

- Home indicator can be selectively added to the button area.

| Option Name | Element Patterns | Description |
| --- | --- | --- |
| Vertical | Primary | For a single action only such as simple confirmation. |
| Primary + Outlined | Emphasizing the secondary action. | |
| Primary + Ghost | Emphasizing the primary button instead of the second button. | |
| Primary + Secondary + Tertiary | Using three buttons is not recommended. / Use only when required. | |
| Horizontal | Contained Primary + Secondary | For two options, especially emphasizing the primary action. |
| Ghost Primary + Secondary | For two options without highlighting the primary action. | |

### Options

##### Text, Avatar & Image List

### Connector: LDSG_Bottom-Sheet_11

#### Light

**Menu**
- Element Pattern
- Title & Description
- Additional Items

**Tab Data**
- Text
- Avatar
- Image

- None (/static/a8e9b6bd230de03add76c84168889dce/Text_Medium_None_24dafefc79.png)
- Page Indicator (/static/f969ac30204cd89b968cc5278e5645da/Text_Medium_Page_Indicator_41ec52bda6.png)
- Link Text (/static/b29f4839f2fe2b138c2e7be84c0c8719/Text_Medium_Link_Text_3f966fac9f.png)
- None (/static/01f750396d9ff466cc1d6300a6b8341e/Text_Large_Default_None_e5c20b2796.png)
- Page Indicator (/static/2056b1976b37713c0df825bd443b1208/Text_Large_Default_Page_Indicator_c4822c937e.png)
- Link Text (/static/57fddfde2a2cb50074c5aefd10423771/Text_Large_Default_Link_Text_cb925ae891.png)
- None (/static/e0894719f2115326b21a45eb6465e506/Avatar_Medium_None_ec58832cab.png)
- Page Indicator (/static/6c7a657bff08cf41cc77ab51d180100e/Avatar_Medium_Page_Indicator_c5ca82cf25.png)
- Link Text (/static/95a50b6dd66d6b23fca2816d6a4088f6/Avatar_Medium_Link_Text_7dade9dcfd.png)
- None (/static/f4ab4e07a168ec47946c3225aa84fa3e/Avatar_Large_Default_None_d43c428da2.png)
- Page Indicator (/static/ffecc8847f66442835443d489b04fd4e/Avatar_Large_Default_Page_Indicator_89ea8b44d8.png)
- Link Text (/static/28c072b82c9726cd02a0584ad263a479/Avatar_Large_Default_Link_Text_359ab15910.png)
- None (/static/f1f6f75fe03d1352c2a9c2f0a53a8aad/Image_Medium_None_f5ef0e2838.png)
- Page Indicator (/static/099414c33c4346852ff6166a9b9f512b/Image_Medium_Page_Indicator_c2a09150db.png)
- Link Text (/static/c22ec3dbd4f23087119cfb6f89a05530/Image_Medium_Link_Text_c07c393420.png)
- None (/static/beb6e21fb98b03faa989d2087a8812c9/Image_Large_Default_None_1f08b83416.png)
- Page Indicator (/static/a3a70d87a76b922f1a1b5d8157c5b486/Image_Large_Default_Page_Indicator_29cd9be7a8.png)
- Link Text (/static/01faa52c0a0c4a611eda66ba39c0f83f/Image_Large_Default_Link_Text_dd1f744520.png)

- Title and description are provided in two sizes.
Default size is large and medium can be selected for a given situation.

- In addition to basic elements including an image, text, and button, you can use additional elements for the bottom sheet.
It will perform as per respective additional elements.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_31_6597fdae3b.png)

Choose the position of the title and description.

##### Grid

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_14_459b750d58.png)

Module and expanded types are available as grid.

##### List

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_15_bc0d92739d.png)

List offers various options. Refer to the Basic List.

##### Full Image

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_16_ba7a078559.png)

Four aspect ratios are supported.
Vertical 4:3 and square 1:1 can be used in the full image bottom sheet only.
 It is recommended to prepare an image pursuant to the guideline in the library file.

| Pattern | Horizontal 16:9 | Horizontal 4:3 | 1:1 | Vertical 4:3 |
| --- | --- | --- | --- | --- |
| Image Bottom Sheet | O | O | X | X |
| Full Image Bottom Sheet | O | O | O | O |

##### Custom

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_17_22c5f50810.png)

You can customize the slot for a given situation.

## Behavior

### Appear / Disappear

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_18_3ff883e940.gif)

When you tap the close button or the dimmer, the modal disappears soon.

### Expandable / Not Expandable

##### Expandable

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/bottom_sheet_19_a487fa1b4c.gif)

Handlebar is used to expand the screen.

- You can drag the handlebar to expand the screen.
It can be expanded up to the full-height, depending on contents.

- If you scroll or drag beyond the top of the bottom sheet, you can expand the screen. (Optional)

- You can dismiss the bottom sheet by dragging the handlebar down when the scroll bar is at the top.

##### Not Expandable

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_20_3663550f75.gif)

If the screen cannot expand, there are cases when the modal is closed by dragging the handlebar down or not.
It can apply appropriately depending on the content.

- You can dismiss the bottom sheet by dragging the handlebar down when the scroll bar is at the top.

- The bottom sheet can fix if it is not valid to close the modal by dragging the handlebar down depending on the content.

### With Keyboard

##### Non-Scrollable

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_21_8928565608.gif)

When there is an action to call the keyboard in the bottom sheet, the modal moves up by the height of the keyboard.

##### Scrollable

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_21_f1292351a9.gif)

If the bottom sheet cannot be fully viewed after calling the keyboard, the scroll bar should appear in the contents area to allow users to view the contents in the modal.

##### Expanded View

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_22_ddaedfa7e9.gif)

As for an expandable bottom sheet, the modal should be expanded up to the full height with the keyboard fixed on the screen.
 It should be the same for bringing down the expanded the modal back to the original height.

### Scroll Area

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_24_0624ef7252.png)

If the height of the content exceeds the maximum height or preset height, the top section is fixed as a scroll area.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_25_6d9ec0eebf.png)

The close button is not scrollable.
Given the characteristics of the image in use, you can choose a different type of button from the provided close button options.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_26_7d60f11d35.png)

When Navigation Bar and additional optins such as Tab and Search are in use, the content section becomes a scrollable area.

Example of scrolling per additional item

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_27_3ce093b288.png)

## Usage

## Do / Don't

### Do

Bottom sheet is fixed at the bottom of the screen and appears over other UI elements.
Header area can be skipped, and it can be arranged from the contents area.

![Do](/static/bfd8ea5bb26975eea08b500419fccaf0/img_ldsg_components_bottom_sheet_28_e932909003.png)

## Do / Don't

### Don't

Fixed position at the bottom and left/right gap cannot be changed.
If you need to align differently with side margins, it is recommended to use a popup.

![Don't](/static/d8e9443a1ee6324a759137fcd13a9f9f/img_ldsg_components_bottom_sheet_29_f04932b051.png)

### Don't

Bottom sheet cannot be used in devices such as tablets or PCs.
It is recommended to use a drawer or pulldown.

![Don't](/static/c9924c3ebe30a8b683626f5302a16a5c/img_ldsg_components_bottom_sheet_30_5abf5d8e74.png)

## Design Specs

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_24_e42c160022.png)

| | Element | Description |
| --- | --- | --- |
| 1 | Flexible Width | The width is adjustable based on the width of the screen (100% of the screen width). |
| 2 | Auto Height | Height is automatically set according to the ratio of the content and image. / It cannot be arbitrarily changed. / It can be set between 0% and 100% excluding the safe area such as status bar. / When the bottom sheet is taller than the maximum height of a device, the scroll bar should appear without exceeding the maximum height. |

### Styles

##### General

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_25_aa93a7d9bd.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Container | Width: Flexible Width, 100% / Height: Auto / Background Color: Changeable / Default: ldsg-color-white |
| 2 | Title | Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-black |
| 3 | Icon | Iconography: Changeable / Contained: Unchangeable / Outlined: Unchangeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-black |
| 4 | Tab | Follows tab rules. |
| 5 | Search | Follows search rules. (Link, TBD) |
| 6 | Button Area | Follows button rules. |

### Options

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_26_d0ebd75bc4.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Image Area | Background Fill: Changeable / Default: None / Provided Size / 16:9 - W 375px, H 210px / 4:3 - W 375px, H 281px / 1:1 - W 375px, H 375px / 3:4 - W 375px, H 500px |
| 2 | Avatar | Follows avatar rules. |
| 3 | Title | Medium / Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-black / Large (Default) / Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-black |
| 4 | Description | Medium (Default) / Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-gray-500 / Large (Default) / Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-gray-500 / Medium (Emphasized) / Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-gray-800 / Large (Emphasized) / Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-gray-800 |
| 5 | Link | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / ldsg-color-role-link |
| 6 | Page Indicator | Follows page indicator rules. (Link, TBD) |
| 7 | List | Follows list rules. |
| 8 | Gird Background | Background Color: Changeable / Default: ldsg-gray-150 |
| 9 | Grid Icon | Iconography: Changeable / Contained: Unchangeable / Outlined: Unchangeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-black |
| 10 | Grid Text | Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-black |

### Landscape Mode

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_sheet_27_a4c8b604ac.png)

- The height of the bottom sheet is determined by the height of its content.
It is same for the landscape mode.

- The height of the bottom sheet may be changed if the height of its content is changed due to device width (if the device does not support standard resolution).

- When the height of the bottom sheet exceeds the maximum height of the screen in the landscape mode, the scroll bar appears in the landscape mode.
It should show the top of the content with the scroll bar at '0'.
