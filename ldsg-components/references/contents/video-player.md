# Video Player

- Family: `contents`
- Source: https://designsystem.line.me/LDSG/components/contents/video-player-en
- Source slug: `/LDSG/components/contents/video-player-en`

## Summary

The video player is used for controlling videos, such as playing them.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_01_2d57fd181c.png)

- Container

- Headline (Optional)

- Center Area (Optional)

- Toolbar

- Dimmer

## Element Patterns and Types

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_02_cbf902355f.png)

The video player provides two types of themes.

| Element Pattern | Description |
| --- | --- |
| Theme A | Basic control functions, such as playback and pause, are provided in the center area. / Optimized for the mobile environment. |
| Theme B | Basic control functions, such as playback and pause, are provided in the toolbar. / Optimized for the PC environment. |

### Scene

### Connector: LDSG_video-player_03

#### Light

**Menu**
- Theme
- Element Pattern

**Tab Data**
- Theme A: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
- Theme B: 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21

- Before Playing (/static/375fed0ad76075ec15974982875f2186/Before_Playing_276389b79b.png)
- AD (/static/4dfd6e8501843aa35a5865676ffb875c/AD_5798058483.png)
- Playing (/static/527dff742dfde2e26e3a8d902abf710a/Palying_2f9fe17c12.png)
- Seek (/static/2b2ce389eb8095b524a9d23ff03c4466/Seek_5c130a129f.png)
- Ended (/static/a28de72c6bf1e022a8dfaf8d402ba8d8/Ended_5e2266a99b.png)
- Setting (/static/ef6dff9d19a1a192398c6661a9f1280a/Setting_fb9b5326eb.png)
- Subtitle (/static/d159f3e464ad12fdbf65d91be38164ec/Caption_1154e75db7.png)
- Error (/static/e074a4b8685462de8a9b71d61b51e68b/Error_4f941c98be.png)
- Thumbnail (/static/8eaf7eaa3552235cb52182915b0eea56/Thumbnail_705ed3104a.png)
- Loading (/static/968e126d125a91bdbd080d3d29accb9e/Loading_511113e416.png)
- PIP Mode (/static/525f6e1495264f7277d03df47bdfac98/PIP_Mode_0cc0d17355.png)
- Before Playing (/static/c2a0946dd412ea93e325c40609007d00/Before_Playing_5de86e0e77.png)
- AD (/static/1177bb7aaee6e3ad843288684ea9afac/AD_720e99ed39.png)
- Playing (/static/527dff742dfde2e26e3a8d902abf710a/Palying_12d0dd50e7.png)
- Seek (/static/bca74f1a152761f8c55b0a7bdae65c48/Seek_0b91793986.png)
- Ended (/static/169b3ee5777cc579a8805c4512a6c51e/Ended_7d7af7a6fa.png)
- Setting (/static/2bec7605c26e42964edbc4f617c9c8e3/Setting_30857a3d1a.png)
- Subtitle (/static/b8d1628ba333184ed065c92df379dfab/Caption_0271462af9.png)
- Error (/static/e074a4b8685462de8a9b71d61b51e68b/Error_d6c1ae479b.png)
- Thumbnail (/static/8eaf7eaa3552235cb52182915b0eea56/Thumbnail_a21187d301.png)
- Loading (/static/968e126d125a91bdbd080d3d29accb9e/Loading_9e75baa5c1.png)
- PIP Mode (/static/525f6e1495264f7277d03df47bdfac98/PIP_Mode_e68d5f0e52.png)

The video player shows different screens depending on the context.
You can select the scene you want to use.

| Option Name | Description |
| --- | --- |
| Before Playing | The screen displayed before playing a video. |
| AD | The screen showing an ad before playing the video. / Select whether to use the screen depending on the ad option. |
| Playing | The screen when playing the video. |
| Seek | The screen when moving to a specific position while playing a video. |
| Ended | The screen when a video ends. |
| Setting | The screen for playback settings, such as subtitles, resolution, and playback rate. |
| Subtitle | Shows subtitles in the video player when enabled. |
| Error | Displayed when an error occurred (e.g., Unable to play the video). |
| Thumbnail | Shows the thumbnail image and length of the video. |
| Loading | A screen displayed while loading the video. |
| PIP Mode | Shows the video in the corner of the device screen when browsing content outside of the video player area. |

### Headline

### Connector: LDSG_video-player_04

#### Light

**Menu**
- Profile Image
- Title
- Slot

**Tab Data**
- True
- False

- True (/static/872d21ac15355f4ac74eef5d8f315cec/True_Only_T_Itle_True_947a57baaf.png)
- False (/static/7a35de8202a223b3056eac81861f9981/True_Only_T_Itle_False_a2591115bd.png)
- True (/static/2b42cfea08867d31233c4ede03421a58/True_Title_Description_True_ad29d3c8ee.png)
- False (/static/fc9c04aa0b876f2f96e045c0fe38c8d8/True_Title_Description_False_afcaa1508c.png)
- True (/static/7aa23d33f58a5f4ccc56ff16edfafe97/True_Title_Sponsor_Name_True_3d85b3baf3.png)
- False (/static/5dacc1f762312065fb978b580f6d26cb/True_Title_Sponsor_Name_False_7570bb5d6e.png)
- True (/static/dd61ce105a0200041ec4360fbf8b07a1/True_Title_Live_True_fee35598e7.png)
- False (/static/c2079d550963a7f4becd92b3de5938a7/True_Title_Live_False_e462c9254b.png)
- True (/static/677023e09c5a327c2002121c592e2916/True_Title_Description_Live_True_53af7ffd26.png)
- False (/static/f88420af8d8e05318b033229e52301cd/True_Title_Description_Live_False_4d86bd9465.png)
- True (/static/ee5594a7fbfd67512ce06efa6e371222/True_Title_Sponsor_Name_Live_True_c7369b8117.png)
- False (/static/cfc996400bf64e1b14a5b9cc1f09030d/True_Title_Sponsor_Name_Live_False_4985c21562.png)
- True (/static/523bda80a0523146785d909efcf6c4f7/True_None_True_2eaec28051.png)
- False (/static/e361fe9f126da05eb1472b34dad27460/True_None_False_f4a8db822c.png)
- True (/static/150e893b6e92326cb3531ae617382ab6/False_Only_T_Itle_True_bf4fa6308e.png)
- False (/static/ee136f6f642caa78624b4eb3c33a84c0/False_Only_T_Itle_False_24820e47f2.png)
- True (/static/136a21f2dc9fa970b29367e60d0efc08/False_Title_Description_True_de2673481f.png)
- False (/static/51c822c7a6ec838faa0dfbc79cdcc98a/False_Title_Description_False_dd2010ade8.png)
- True (/static/aae62e1625c24d2dce19490d274e5499/False_Title_Sponsor_Name_True_9c748f2654.png)
- False (/static/f6b4d98fae92565a790a5ba3ee6b4d5f/False_Title_Sponsor_Name_False_a85a76bcb3.png)
- True (/static/a88dead929c36e06abb955fe97395933/False_Title_Live_True_41751fc922.png)
- False (/static/9dfe65a99d7e548c22d50a5abefaca39/False_Title_Live_False_9facceffb8.png)
- True (/static/a0fe2f2e99611d8f41a0baa7fada76b3/False_Title_Description_Live_True_54e6b8ed55.png)
- False (/static/29e81fdeb26f38be6e07b0063bb7eb06/False_Title_Description_Live_False_b72836d3f9.png)
- True (/static/c4950fd0226690c4b360a7b3d4d30e5e/False_Title_Sponsor_Name_Live_True_5956a6610c.png)
- False (/static/e499aeb1864fc0e44917d5c0a43c6588/False_Title_Sponsor_Name_Live_False_6c5c3539f8.png)
- True (/static/bb6e0846388f818245121076a3e41f2b/False_None_True_31bef8f7bd.png)
- False (/static/3247190fa7da18e3cdb44fb260c4c490/False_None_False_3149b14176.png)

Select whether to provide the profile image.
Customize the slot depending on the context.
For more information about the slot options, see the Child Elements section below.

| Option Name | Description |
| --- | --- |
| Only Title | Used to provide the title alone. |
| Title + Description | Used to provide additional information about the video. |
| Title + Sponsor Name | Used for the ad screen only. |
| Title + Live | Used for the live video only. / For more information about the live options, see the Child Elements section below. |
| Title + Description + Live | Used to provide additional information about the live video. |
| Title + Sponsor Name + Live | Used for the ad screen for live videos only. |
| None | No options are used. |

### Toolbar

### Connector: LDSG_video-player_05

#### Light

**Menu**
- Theme
- Slot

**Tab Data**
- Theme A: 0, 1
- Theme B: 2, 3

- True (/static/d26e12b84188acadb78d8b93decac6da/Theme_A_True_c9290abaa8.png)
- False (/static/c01b32f158132b762ff4d96cf391c1f3/Theme_A_False_c2e2ad3433.png)
- True (/static/d73dd9179b74ba7251842fd35cd3cacf/Theme_B_True_6902306a70.png)
- False (/static/2b3656cadf6c63637768b3dc5c31fdca/Theme_B_False_a8135257e0.png)

Customize the slot depending on the context.
For more information about the slot options, see the Child Elements section below.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_59_32c187920d.png)

Theme A: Select whether to show the play time on track.
Theme B: Use the previous/next video option depending on the Play/Pause status.

### Control

#### Play

### Connector: LDSG_video-player_06

#### Light

**Menu**
- Theme
- Status
- Previous
- Next

**Tab Data**
- Theme A
- Theme B

- Enabled (/static/fea2304eda716927c0144b955ba687f8/Theme_A_Play_Enabled_Enabled_84af27b772.png)
- None (/static/f3a57e50f650fbf0caedb38ca5f8bcda/Theme_A_Play_Enabled_None_464af2c33e.png)
- Enabled (/static/ec4a248981618398b9deba053cb3ff60/Theme_A_Play_None_Enabled_82e245582c.png)
- None (/static/b38ad84d03d37df3351101c118618977/Theme_A_Play_None_None_f2fd1bfb30.png)
- Enabled (/static/ac662dcce6365d98c0360ca860d236ac/Theme_A_Play_Duration_Enabled_Enabled_360cae57f5.png)
- None (/static/142757b61d156af58c900d027d6bcc32/Theme_A_Play_Duration_Enabled_None_37f62ec0c6.png)
- Enabled (/static/8ec0b1e85fb1481214a0c33b3036e82f/Theme_A_Play_Duration_None_Enabled_6e2f307dc8.png)
- None (/static/908eaf81232c7ae19e33cd6757191e7d/Theme_A_Play_Duration_None_None_9cda3f62b7.png)
- Enabled (/static/1acafdd91e443e32370e206b0dbaab86/Theme_A_Pause_Enabled_Enabled_e87b53afcf.png)
- None (/static/604b59d2f75610a2eb66f3aebaf75902/Theme_A_Pause_Enabled_None_f492e8e463.png)
- Enabled (/static/fa3384f7ae195e1ab4e4f1f46d68888f/Theme_A_Pause_None_Enabled_86ca68d8f2.png)
- None (/static/a8d750922db1e51dcf970ebdaa35b7f7/Theme_A_Puase_None_None_4c22958255.png)
- Enabled (/static/6af688c32635ef82a40afb38090b965b/Theme_B_Play_Enabled_Enabled_9eceec798e.png)
- None (/static/967e4ec689951613af1f3284fe74c88d/Theme_B_Pause_None_Enabled_59f72aefc1.png)
- Enabled (/static/cf4d89c64b7d3e4a778ed4cb026f6ea8/Theme_B_Play_None_Enabled_3be7d0bde8.png)
- None (/static/a590c3e2d870f1de432616126529db5f/Theme_B_Play_None_None_c0d97ad0ee.png)
- Enabled (/static/b2e52ddc46c0c2a2f61af83dccd7e641/Theme_B_Pause_Enabled_Enabled_be4272ae32.png)
- None (/static/694173d4f5e40e6c6e9cc49e7db84f3a/Theme_B_Pause_Enabled_None_77babc5842.png)
- Enabled (/static/967e4ec689951613af1f3284fe74c88d/Theme_B_Pause_None_Enabled_17d733e840.png)
- None (/static/1948e2846f2859b8cd3ca8faf9bbdab5/Theme_B_Puase_None_None_e716959ca6.png)

Theme A: Select whether to show the play time with the play button.
Use the previous/next video option depending on the Play/Pause status.

#### Seek

### Connector: LDSG_video-player_07

#### Light

**Menu**
- Theme
- Element Pattern

**Tab Data**
- Theme A: 0, 1, 2
- Theme B: 3, 4, 5

- Video Track Move (/static/8e85890574ae0fb19179ee96360c386b/Theme_A_Video_Track_Move_3805db5ea0.png)
- Tap To Seek (/static/54fe947edec7a0826594e0a1d5c2b0a7/Theme_A_Tap_To_Seek_449e708fb4.png)
- Volume Value (/static/6583c4933a137ca0dca64d46a384f54b/Theme_A_Volume_Value_0f892267a8.png)
- Video Track Move (/static/754c5bf8ff919b4693aec18214c83934/Theme_B_Video_Track_Move_3ff282e738.png)
- Tap To Seek (/static/d1bb1a7e3c856a79547b56b52d95b670/Theme_B_Tap_To_Seek_294b2b1c91.png)
- Volume Value (/static/e62b6a85f47ae938a9d5cab3978831c8/Theme_B_Volume_Value_a9fea3e3f4.png)

Move to a specific position while playing the video.

| Option Name | Description |
| --- | --- |
| Video Track Move | Drag the thumb of the track to change the current time. |
| Tap To Seek | Double tab the left/right side of the screen to change the current time. |
| Volume Value | Use the up/down key of the keyboard to change the volume on the PC. |

#### Ended

### Connector: LDSG_video-player_08

#### Light

**Menu**
- Theme A
- Element Pattern

**Tab Data**
- Theme A: 0, 1, 2, 3
- Theme B: 4, 5, 6, 7

- Cancel Label (With Autoplay) (/static/52bb833b67cc075176ffb2803b9bcb1a/Theme_A_Cancel_Label_With_Autoplay_ec09be80fa.png)
- Replay Label (/static/4274470f9ffca98c3bb19eba66cc9608/Theme_A_Replay_Label_d613f0d96d.png)
- Replay Label + Outlink Label (/static/5c7ad8654036007f15a1bce663b77b5b/Theme_A_Replay_Label_Outlink_Label_3960d25aa6.png)
- Recommended Video (/static/7f1c70e5e08ac7da93a747986896b69a/Theme_A_Recommended_Video_51fab5c831.png)
- Cancel Label (With Autoplay) (/static/216d27c5385abf7bded9fb29f3e7ea86/Theme_B_Cancel_Label_With_Autoplay_dce645e854.png)
- Replay Label (/static/77c960addc298756fe7163132a56dfe7/Theme_B_Replay_Label_4334a6e081.png)
- Replay Label + Outlink Label (/static/0cabaf48aeca4c1a473b0a9b5ffd560b/Theme_B_Replay_Label_Outlink_Label_93528a3f21.png)
- Recommended Video (/static/045f8facb63bfc8b7d8641742135d74c/Theme_B_Recommended_Video_fe84f8ca69.png)

You can play the next video or see the recommended video list at the end of the video.

| Option Name | Description |
| --- | --- |
| Cancel Label (With Autoplay) | Autoplay enabled: Play the next video automatically. |
| Replay Label | Autoplay disabled: Show the Replay button. |
| Replay Label + Outlink Label | Autoplay disabled: Move to different page by using the Replay button or Outlink button. / The button name can be set in the service. |
| Recommended Video | Go to another video via the recommended video list. / For more information about the recommended video options, see the Child Elements section below. |

#### Error

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_09_480a8118b1.png)

Three error screens are provided.

| Option Name | Description |
| --- | --- |
| Play Error | Unable to play the video due to an error. |
| Country Error | Unable to play the video in this country. |
| Network Error | Unable to play the video due to a network error. / Select the Retry button to refresh the video player. |

#### PIP Mode

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_10_e65aeed361.png)

Use the Tab to play or pause the video in the corner of the device's screen.
An error screen will be displayed when the player is unable to play the video.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_11_963f864c77.png)

Four image ratios are provided.
We recommend you follow the guidelines when creating an image file.
For more information, refer to Do & Don't in the Usage section.

### Child Elements

#### Live Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_12_64b09ef3b7.png)

The live tag is provided by default in the live video.
Select the playtime and options (viewers and players) depending on the status of the live video.

#### Recommended Video Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_13_99dc183a04.png)

Four image ratios are provided.
We recommend you follow the guidelines when creating an image file.
For more information, refer to Do & Don't in the Usage section.
Use a thumbnail with or without the Play icon.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_14_9df8722da2.png)

The left/right button option is provided for the recommended video list.
Use the See More button to go to a different page for less than three images.
The button name can be set in the service.

#### Slot Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_15_2d5a22b0fc.png)

| Option Name | Description |
| --- | --- |
| Resolution | Go to the screen for setting the resolution. / The resolution button will be changed to that with the selected resolution value. / Select the arrow direction for each component (headline/toolbar). |
| Subtitle | Caption On/Off: Set to Off by default. / Not available in the live video. |
| Playback Rate | Go to the screen for setting the playback rate. |
| Share (TBD) | Share the video from the settings screen or bottom sheet. |
| More | Go to the screen for setting the video. |
| Screen | Choose the screen option: Full/Default. |
| Volume | Control the volume using Mute/Unmute depending on the volume. / Set to Mute by default. / The No Sound icon will be displayed for videos without sound. |
| Seek | Skip back and forward by 15 seconds. / The skip length can be entered by the user. (Default: 15) |
| Replay | Replay the video. |
| Outlink | Go to different page. |
| PIP Mode | Turn on the PIP mode to play the video outside the video player area. |
| See More | Used for the ad screen only. / Redirect the user to the linked ad page. |
| Current Time / Duration | Can be used in Theme B. / The current/total play time of the video will be displayed. |

## Behavior

### Connector: ldsg-video-player-behavior-en

#### Theme A

### Show/Hide

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_16_f8766222d5.gif)

All controls are only operated within the video player. You can tap anywhere to show the control UI.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_15_5de4b8d546.gif)

The display options for Hover and Press are as follows.
Hover is used for PC web only.

### Control

#### Full Screen

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_17_cf8e1b31ab.gif)

Switch to full-screen mode to use the native player (iOS) or expand the device's screen size (Android).
The video size is adjusted based on the maximum width if the device direction is changed.

#### AD Skip

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_18_f4b654399d.gif)

This area will change to a Skip button depending on the ad duration.
However, this area may not be available depending on the ad platform policy.

#### Seek

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_19_a176565729.gif)

Drag the Thumb of the track or double-tap the left or right side of the screen to change the current time.
The Skip length for the double-tap action can be entered by the user. (Default: 15)

#### Volume

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_20_747c47c5df.gif)

Hover the cursor over the volume button to show the volume slider. Control the volume using the slider.
The location of the volume slider depends on the component (Headline/Toolbar).

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_21_d945d0a1c0.gif)

Use the up/down key of the keyboard to change the volume.
The volume can be increased or decreased by 5%.

Appear & Disappear - Key press

Press the volume key to control the volume.
If you Hold/Hit the key, it will be animated faster than pressing.

#### Ended

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_22_7c4621e700.gif)

The video player plays the next video automatically or shows the Replay/Outlink button at the end of the video depending on the auto-play settings.

Appear - Auto Play on/off

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_23_aa3e484f61.gif)

Move around the recommended video list by swiping the screen or using the left and right buttons.

#### Setting

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_24_841950c372.gif)

Click the See More button to show the settings as an Overlay.

#### Subtitle

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_25_36bd71188e.gif)

Two lines of subtitles are provided depending on the width, and they can be turned On or Off with the Caption button.

#### PIP Mode

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_26_bf594b68e0.gif)

Turn on PIP mode to play the video in the corner of the device screen using the PIP button.
Press and drag to move the video player to any location within the device screen.
Tap the screen to play or pause the video and close PIP mode to go back to the default screen.

#### Theme B

### Show/Hide

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_27_91d9a151af.gif)

All controls are only operated within the video player.
You can tap anywhere to show the control UI.
Same as Theme A

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_50_49d0d3109f.gif)

The display options for Hover and Press are as follows.
Hover is used for PC web only.
Same as Theme A

### Control

#### Full Screen

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_28_408097fcab.gif)

Switch to full-screen mode to use the native player (iOS) or expand the device's screen size (Android).
The video size is adjusted based on the maximum width if the device direction is changed.
Same as Theme A

#### AD Skip

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_29_e8ad7a077e.gif)

This area will change to a Skip button depending on the ad duration.
However, this area may not be available depending on the ad platform policy.
Same as Theme A

#### Play/Pause

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_30_d49b9dc07c.gif)

Play or pause the video using the space bar.

#### Seek

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_31_8a902d0e72.gif)

Change the current time by dragging the Thumb of the track or the left/right keys on the keyboard.
The Skip length for the left/right key action can be entered by the user. (Default: 15)

#### Volume

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_32_fa72e0b384.gif)

Control the volume using the slider.
The location of the volume slider depends on the component (Headline/Toolbar).

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_33_9b3c3a95a4.gif)

Use the up/down key of the keyboard to change the volume.
The volume can be increased or decreased by 5%.

#### Ended

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_34_abb9fca47d.gif)

The video player plays the next video automatically or shows the Replay/Outlink button at the end of the video depending on the auto-play settings.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_35_d418eae01d.gif)

Move around the recommended video list by swiping the screen or using the left and right buttons.

#### Setting

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_36_f49104b7bb.gif)

Click the See More button to show the settings as an Overlay.

#### Subtitle

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_37_dbddbd2ccb.gif)

Two lines of subtitles are provided depending on the width, and they can be turned On or Off with the Caption button.

#### PIP Mode

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/video_player_38_c414972516.gif)

Turn on PIP mode to play the video in the corner of the device screen using the PIP button.
Press and drag to move the video player to any location within the device screen.
Tap the screen to play or pause the video and close PIP mode to go back to the default screen.

## Usage

## Do / Don't

### Caution

Please do not use the play time option for both the video track and the play button.

![Caution](/static/5ec46c84d0f38f28ae91c0dcff0b091c/img_ldsg_components_video_player_39_11d291e9c1.png)

### Caution

Pay attention to the use of the video track when playing an ad.
By default, the video track will not be provided.
Depending on the service ad platform, you can select whether to provide the track.

![Caution](/static/a2ffb2ee721ff88e3045cc0004063d66/img_ldsg_components_video_player_40_7f76b8125e.png)

### Do

Recommended video thumbnails that exceed the video player size are dimmed.

![Do](/static/556594ab6247a53476cd5006c9b4d1c1/img_ldsg_components_video_player_41_62068377e8.png)

### Don't

The number of icons should not be greater than that of the slots provided.

![Don't](/static/4a55bd1dae82103bbf007f2671b1a561/img_ldsg_components_video_player_42_6b7a2c8fb3.png)

### Don't

Multiple items within the Slot option cannot be selected.

![Don't](/static/3b2cd078cab06792a48c5de89a056405/img_ldsg_components_video_player_43_bbdde121a0.png)

### Do

The See More button can only be used for ads.

![Do](/static/3cb7dd6f8e55de734bd5aba8898b1a2a/img_ldsg_components_video_player_44_d243bc7fb4.png)

### Do

The current and total playtime option is used in Theme B only.

![Do](/static/d4b5f03ece6b0396013c5e506fcb5da0/img_ldsg_components_video_player_45_fe3fcb0ae4.png)

## Design Specs

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_46_52ab4a3dc1.png)

All themes in the video player are designed to be responsive to the device.
Select from Small, Medium, or Large for the device width.
Depending on the service, fixed type video players can be used with specified themes and sizes.

| Width Size | Option Name | Description |
| --- | --- | --- |
| 0px ~ 1024px | Small | Used in the mobile device. |
| 1025px ~1799px | Medium | Used in the tablet device. |
| 1800px~ | Large | Used in PC. |

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_47_4a9bbe08b2.png)

The title length should not exceed one line.
Consider the space between the title and icon, the left and right margins, and the video player width.

| | Element | Description |
| --- | --- | --- |
| 1 | Flexible Width | Possible to set for each service. / Be careful not to exceed the device width. |
| 2 | Flexible Height | Possible to set for each service. / It is recommended to set the height based on the image ratio. |

### Placement

#### PIP Mode

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_48_8b6c833a73.png)

The width and height of the video player in PIP mode can be set within 100% (width) and 70% (height) of the device, excluding the left and right margins (16).
The height of the home indicator should be included in the 70% of the height (iOS).
It is recommended to customize it using the same ratio as the default video player.

#### Recommended Video Option

### Connector: ldsg-video-player-recommended-video-option-en

#### Small

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_49_8573fdd7e5.png)

- The width and height of the custom thumbnail can be set within 100% (width) and 70% (height) of the video player, excluding the left and right margins (12).

- The height of the recommended video title and Toolbar should be included in the 70% of the height.

#### Medium

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_50_82fe7802ea.png)

- The width and height of the custom thumbnail can be set within 100% (width) and 70% (height) of the video player, excluding the left and right margins (16).

- The height of the recommended video title and Toolbar should be included in the 70% of the height.

#### Large

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_51_f352e8bc8f.png)

- The width and height of the custom thumbnail can be set within 100% (width) and 70% (height) of the video player, excluding the left and right margins (24).

- The height of the recommended video title and Toolbar should be included in the 70% of the height.

### Styles

#### Container

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_52_0fdab1004c.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Container | Width: Flexible Width, 100% / Height: Flexible Height, 100% / Background Color: Unchangeable / Default: ldsg-color-black |

#### Headline

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_53_e9426d13a0.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Profile Image | Follows avatar rules |
| 2-1 | Title | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 2-2 | Description | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-gray-150 |
| 3 | Live | Tag / Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Live Time / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Audience / Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 4 | Replay | Tag / Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Live Time / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Audience / Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 5 | Sponsor Name | Tag / Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-gray-150 / Description / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-gray-150 |
| 6 | Option Slot | Follows slot option items rule below |

#### Toolbar

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_54_0640c7aa3b.png)

| | Element | Properties |
| --- | --- | --- |
| 1-1 | Current Time | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 1-2 | Duration | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 2 | Video Track | Follows slider rules |
| 3 | Option Slot | Follows slot option items rule below |
| 4-1 | Previous Video Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 4-2 | Next Video Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 5 | Play/Pause Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |

#### Scene

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_55_2b94268aea.png)

| | Element | Properties |
| --- | --- | --- |
| 1-1 | Previous Video Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 1-2 | Next Video Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 2 | Play/Pause Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 3 | Duration | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 4-1 | AD Count | Background: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-black-50 / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Description Default: ldsg-color-white / Number Default: ldsg-color-lightgreen-500 |
| 4-2 | Skip Button | Background: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-black-50 / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 5 | Play Position | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 6 | Position Gap | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 7 | Volume Value | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 8-1 | Seek | Background: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-white-20 |
| 8-2 | Backward/Forward 15 sec | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 9 | Backward/Forward 15 sec | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_56_9c3890553c.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Progress | Follows progress indicator rules |
| 2 | Action Button | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 3 | Replay/Out-link Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 4 | Left/Right Button | Background: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-black-80 / Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 5 | Recommended Videos Title | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 6 | Service See More Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 7 | Subtitle | Background: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-black-40 / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 8 | Error Icon | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-gray-400 |
| 9 | Error Description | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-gray-400 |
| 10 | Duration | Background: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-black-50 / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 11 | Loading | Follows progress indicator rules |
| 12 | Close Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 13 | PIP Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| 14 | Play/Pause Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_57_eedd67285b.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Close Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-white-50 |
| 2 | Setting | Background: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-black-50 / Pressed: ldsg-opacity-white-10 / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Lable Default: ldsg-color-gray-350 / Values Default: ldsg-color-white |
| 3 | Back Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-white-50 |
| 4 | Setting Option | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Selected: ldsg-color-lightgreen-500 |
| 5 | Setting | Background: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-black-60 / Pressed: ldsg-opacity-white-10 / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Lable Default: ldsg-color-gray-350 / Values Default: ldsg-color-white |
| 6 | Back Button | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-gray-350 |
| 7 | Lable | Background: Unchangeable / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-gray-350 |

#### Slot Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_video_player_58_478c176e59.png)

| Element | Properties |
| --- | --- |
| Resolution | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| Subtitle | Iconography: Unchangeable / Contained: Unchangeable / Outlined: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| Playback Rate | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| Share | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| More | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| Screen | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| Volume | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| Prev-15/Next+15 | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| Replay | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| Outlink | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| PIP Mode | Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| See More | Background: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-black-50 / Iconography: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white / Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
| Current Time/Duration | Typography: Changeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-color-white |
