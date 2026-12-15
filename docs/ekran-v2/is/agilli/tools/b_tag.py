"""Agent B: give every V2 task one visual kind (sahne | yungul | sekilsiz) and the art it needs.

Principle (owner, direction B): a picture only when it helps the learner understand
the situation (who speaks, where, which object).

  sahne    - the main area is a picture the learner looks at or acts on: several people,
             a place, physical objects, a map, a photo board or a comic.
  yungul   - the main area is conversation UI: chat, voice message, call, or one partner
             face to face. Small avatar, small icons or a photo thumbnail at most. No background.
  sekilsiz - text, buttons, colour only: forms, drafts, keypad / letter dictation, text cards.

Output: ../B_vizual_teq.csv  (id,unit,lesson,order,screen,mode,tag,figures,props,bg,reason)
Art ids: existing cut art is written bare (ilora_talk, tea_cup, bg_cafe_table).
         Planned but not drawn yet: bg_course_morning, bg_party_room (prompts 5 and 7).
         Code-drawn scenes that already exist in the app: kod:CountryMap, kod:DrawnScene_room ...
         Anything else that must be drawn: new:<name>.
"""
import csv
import os
import re
import sys

from b_load import OUT_DIR, load_tasks

EXISTING_ART = set('''backpack bg_cafe_table bg_kitchen_table bun_neutral bun_talk business_card
cafeman_neutral cafeman_talk cheese coffee_black coffee_milk croissant curly_neutral curly_talk envelope
glasses_neutral glasses_talk keys milk_jug note_folded note_torn notebook phone pushpin sticky_note
sugar_bowl tea_cup teapot umbrella water_glass'''.split())
for _c in ('ilora', 'lamir', 'tessa'):
    for _s in ('bye', 'listen', 'neutral', 'puzzled', 'smile', 'talk', 'thanks', 'think'):
        EXISTING_ART.add(f'{_c}_{_s}')
PLANNED_MISSING = {'bg_course_morning', 'bg_party_room'}

# ---------------------------------------------------------------- tag decision

REASON = {
    'forma': 'Forma doldurmaq: sahələr və klaviatura, şəkil kömək etmir',
    'qaralama': 'Qaralamada səhvi düzəltmək: yazı məşqidir',
    'chat': 'Messencer görünüşü: kiçik avatar kifayətdir',
    'voice': 'Səsli mesaj: messencer və kiçik avatar',
    'relay': 'Çatda xəbər ötürmək: messencer kifayətdir',
    'dict': 'Diktə: rəqəm və ya hərf lövhəsi, şəkil kömək etmir',
    'dict_photo': 'Diktə, amma şəkil kartı mənanı göstərir: kiçik şəkil',
    'unanswered': 'Çatda cavabsız mesajı tapmaq: messencer',
    'latest_chat': 'Çat yazışması oxunur: messencer kifayətdir',
    'give_chat': 'Kartı çatdakı avatara vermək: kiçik avatarlar',
    'comic_light': 'İki nəfərin balonları: kiçik avatar və kartlar',
    'text_cards': 'Yalnız mətn kartları və sahələr: adam lazım deyil',
    's3': 'Söhbət ağacı: bir tərəf-müqabil, fon lazım deyil',
    's2_note': 'Bir tərəf-müqabil və qeyd vərəqi: kiçik avatar',
    'one_partner': 'Bir tərəf-müqabil: kiçik avatar kifayətdir',
    'call': 'Telefon və ya video zəng: kiçik pəncərə',
    'role_card': 'Cavab rol kartında və ya ikondadır: avatar kifayətdir',
    'photo_card': 'Söz mətndən gəlir, şəkil yalnız kiçik kartdır',
    'people_tap': 'Bir neçə adam: kimin danışdığını görmək lazımdır',
    'people_give': 'Əşyanı adama vermək: adamlar və əşya görünməlidir',
    'notes_people': 'Yazını deyən adama vermək: adamlar səhnədə görünməlidir',
    'objects_tap': 'Əşya və ya yer şəkildə seçilir',
    'map': 'Xəritədə yer seçilir: xəritə əsas şəkildir',
    'album': 'Albom səhifəsi: şəkillər toxunuş hədəfidir',
    'room': 'Əşyanın yeri otaqda görünməlidir',
    'shelf': 'Rəfdəki əşyalar rəng və növə görə seçilir',
    'tray': 'Sini və ya masa: əşyalar real şəkil kimi qoyulur',
    'comic': 'Komiks kadrları: balon şəklə aparılır',
    'object_needed': 'Cavab görünən əşyadan asılıdır',
    'action_cue': 'Nə deyəcəyini hərəkət və yer göstərir',
    'two_people': 'İki-üç adam və hərəkət birlikdə görünməlidir',
    'table_top': 'Masa üstü: əşya seçimi şəkildə görünür',
    'card_choice': 'Seçim yalnız mətn kartıdır: kiçik avatar',
    'photo_caption_people': 'Şəkil altı: iş və ya adam yalnız şəkildə görünür',
    'photo_caption_light': 'Şəkil altı, amma kim olduğu mətndədir: kiçik şəkil',
    'video_grid': 'Video zəngdə bir neçə adam: adam şəkildə seçilir',
    'voice_tap': 'Çatdakı səsli mesaja toxunmaq: messencer',
    'icon_cards': 'Lazım olan kartı seçmək: ikon kartları, kiçik avatar',
    'text_target': 'Hədəf mətndir (kod, ad): düymə və kartlar kifayətdir',
    'text_target_voice': 'Hədəf mətndir (ad, soyad): kartlar və kiçik avatar',
    'balloons_people': 'Balonu deyən adama aparmaq: adamlar şəkildə görünməlidir',
}

# Explicit per-task decisions after reading each row. Value: (tag, reason key).
OVERRIDE = {
    # --- U1
    'd1_c07a': ('sahne', 'action_cue'),       # leaving the cafe, waving -> Bye
    'd1_c07b': ('yungul', 'dict_photo'),      # video subtitle: small video frame
    'd3_c05': ('yungul', 'voice_tap'),
    'd5_c04': ('sahne', 'two_people'),        # teacher gives book, Lamir hands pen
    'd5_c11': ('sahne', 'action_cue'),        # books fell, you picked them up
    'd6_c12': ('sahne', 'action_cue'),        # stepped on İlora's foot
    'd6_c13': ('yungul', 'card_choice'),
    'd7_c07': ('yungul', 'role_card'),
    'd8_c13': ('yungul', 'latest_chat'),
    # --- U2
    'u2d1a_c03': ('sahne', 'object_needed'),  # cafe queue, order card
    'u2d1a_c10': ('sahne', 'action_cue'),     # lift, buttons on her side
    'u2d1b_c03': ('sahne', 'objects_tap'),    # counting buses at the stop
    'u2d1b_c08': ('sahne', 'objects_tap'),    # read, then tap the bus
    'u2d1b_c10': ('yungul', 'role_card'),     # ticket office: '8 people' is a number on a card
    'u2d2_c03': ('sahne', 'objects_tap'),     # objects on the table
    'u2d2_c16': ('sahne', 'people_tap'),
    'u2d3a_c08': ('sahne', 'objects_tap'),    # 3 cards in wallet
    'u2d3a_c13': ('yungul', 'role_card'),
    'u2d3b_c03': ('yungul', 'role_card'),
    'u2d3c_c03': ('yungul', 'role_card'),
    'u2d3b_c11': ('yungul', 'role_card'),
    'u2d3a_c04': ('yungul', 'call'),
    'u2d3c_c07': ('yungul', 'call'),
    'u2d7a_c15': ('yungul', 'call'),
    'u2d7a_c13': ('yungul', 'role_card'),
    'u2d4_c10': ('yungul', 'role_card'),
    'u2d4_c14': ('yungul', 'text_target_voice'),  # key cards differ only by surname text
    'u2d3c_c09': ('sekilsiz', 'text_target'),  # flight board: codes only, announcement voice
    'u2x_c07': ('sekilsiz', 'text_target'),    # flight board: city spelled
    'u3x_c11': ('sahne', 'map'),               # simple 4-city map
    'u6d5_c05': ('sahne', 'people_tap'),
    'd6_c07': ('sahne', 'action_cue'),         # waiter with his back turned -> Excuse me
    'u2d4_c13': ('yungul', 'comic_light'),
    'u2d5_c03': ('sekilsiz', 'text_cards'),
    'u2d5_c09': ('sahne', 'objects_tap'),     # corridor doors
    'u2d5_c13': ('sahne', 'notes_people'),
    'u2d6_c03': ('yungul', 'icon_cards'),
    'u2d6_c11': ('sekilsiz', 'text_cards'),
    'u2d7a_c07': ('yungul', 'role_card'),
    'u2d7a_c17': ('sahne', 'objects_tap'),    # board + dumbbell rack
    'u2d7b_c12': ('sahne', 'people_give'),    # birthday cake candles
    'u2d8_c03': ('yungul', 'icon_cards'),
    'u2x_c10': ('sahne', 'objects_tap'),      # corridor, 4 doors
    # --- U3
    'u3d1_c03': ('yungul', 'icon_cards'),
    'u3d2a_c03': ('yungul', 'icon_cards'),
    'u3d2a_c09': ('yungul', 'icon_cards'),    # flags on a reception board (code)
    'u3d3a_c03': ('yungul', 'icon_cards'),
    'u3d3b_c17': ('yungul', 'icon_cards'),
    'u3d6_c03': ('yungul', 'icon_cards'),
    'u3d7_c03': ('yungul', 'icon_cards'),
    'u3d7_c16': ('yungul', 'icon_cards'),
    'u3d2b_c07': ('yungul', 'dict_photo'),
    'u3d2b_c15': ('yungul', 'role_card'),
    'u3d5a_c08': ('yungul', 'call'),
    'u3d5a_c11': ('sahne', 'two_people'),     # relay: woman -> Lamir on the train
    'u3d5a_c03': ('sahne', 'video_grid'),
    'u3d5a_c07': ('sahne', 'video_grid'),
    'u3x_c08': ('sahne', 'video_grid'),
    'u3d5b_c04': ('yungul', 'call'),
    'u3d5b_c10': ('yungul', 'photo_card'),
    'u3d3a_c13': ('sekilsiz', 'text_cards'),
    'u3d3b_c15': ('sekilsiz', 'text_cards'),
    'u3d8_c14': ('sekilsiz', 'text_cards'),
    'u3d4_c12': ('sahne', 'table_top'),       # Georgian flag on a bag, metro card
    'u3d6_c15': ('sahne', 'map'),
    'u3d1_c16': ('sahne', 'table_top'),       # postcards
    'u3d8_c08': ('sahne', 'two_people'),
    'u3x_c09': ('sahne', 'two_people'),
    'u3d2b_c17': ('sahne', 'people_give'),    # suitcases
    # --- U4
    'u4d1_c03': ('sahne', 'people_tap'),
    'u4d1_c17': ('sahne', 'people_tap'),
    'u4d1_c13': ('sahne', 'action_cue'),      # you open the door to Tessa
    'u4d1_c15': ('sahne', 'two_people'),      # introduce two people
    'u4d1_c09': ('sahne', 'two_people'),      # classmate + woman, give name card
    'u4x_c02': ('sahne', 'two_people'),       # neighbour with unknown woman
    'u4d1_c05': ('yungul', 'dict_photo'),
    'u4d2a_c15': ('yungul', 'dict_photo'),
    'u4d2b_c05': ('yungul', 'dict_photo'),
    'u4d6_c07': ('yungul', 'dict_photo'),
    'u4d7_profile': ('yungul', 'dict_photo'),
    'u4d8_c05': ('yungul', 'dict_photo'),
    'u4d8_c10': ('yungul', 'dict_photo'),
    'u4x_c05': ('yungul', 'dict_photo'),
    'u4x_profile': ('yungul', 'dict_photo'),
    'u4d5_c15': ('yungul', 'photo_card'),
    'u4d4_c11': ('sahne', 'table_top'),       # photo into Family/Friends folder
    'u4d5_c09': ('yungul', 'card_choice'),
    'u4x_c12': ('yungul', 'card_choice'),
    'u4d6_c09': ('sahne', 'table_top'),       # cakes with numbers
    'u4d6_c15': ('yungul', 's2_note'),
    'u4d6_c16': ('sahne', 'objects_tap'),
    'u4d4_c14': ('sahne', 'album'),
    'u4d7_c09': ('yungul', 'latest_chat'),
    'u4d8_c13': ('sahne', 'photo_caption_people'),  # job only visible in the photo
    'u4d5_c11': ('yungul', 'give_chat'),
    'u4d5_c03': ('sahne', 'album'),
    'u4d6_c17': ('sahne', 'album'),
    'u4d3_c07': ('sahne', 'album'),
    # --- U5
    'u5d1_c06': ('sahne', 'object_needed'),
    'u5d1_c09': ('sahne', 'object_needed'),
    'u5d1_c25': ('sahne', 'room'),
    'u5d1_c21': ('sahne', 'table_top'),
    'u5d1_c24': ('sahne', 'shelf'),
    'u5d1_c28': ('sahne', 'room'),
    'u5d2_c04': ('sahne', 'table_top'),
    'u5d2_c05': ('sahne', 'object_needed'),   # this / that: near and far
    'u5d2_c09': ('yungul', 'role_card'),      # memory balloon
    'u5d2_c12': ('yungul', 'photo_caption_light'),
    'u5d3_c09': ('sahne', 'room'),
    'u5d3_c11': ('sahne', 'room'),
    'u5d3_c21': ('sahne', 'room'),
    'u5d3_c24': ('sahne', 'action_cue'),      # hand keys to İlora
    'u5d3_c26': ('sahne', 'room'),
    'u5d3_c28': ('sahne', 'action_cue'),      # hand bag to İlora
    'u5d4_c04': ('sahne', 'room'),
    'u5d4_c09': ('sahne', 'action_cue'),      # neighbour searching pockets
    'u5d4_c22': ('yungul', 'photo_card'),
    'u5d4_c26': ('sahne', 'action_cue'),      # glasses in your hand
    'u5d4_c29': ('yungul', 'photo_card'),
    'u5d5_c05': ('sahne', 'object_needed'),   # colour of the cup in your hand
    'u5d5_c08': ('sahne', 'shelf'),
    'u5d5_c21': ('yungul', 'one_partner'),
    'u5d5_c22': ('sahne', 'objects_tap'),
    'u5d5_c25': ('sahne', 'shelf'),
    'u5d5_c28': ('sahne', 'shelf'),
    'u5d6_c04': ('sahne', 'table_top'),
    'u5d6_c06': ('sahne', 'people_give'),
    'u5d6_c10': ('sahne', 'object_needed'),
    'u5d6_c11': ('sahne', 'people_give'),
    'u5d7_c03': ('yungul', 'icon_cards'),
    'u5d7_c07': ('yungul', 'call'),
    'u5d7_c09': ('yungul', 'call'),
    'u5d8_c04': ('sahne', 'object_needed'),   # waitress shows the red umbrella
    'u5d8_c08': ('sahne', 'object_needed'),   # boy has two pens
    'u5x_c02': ('sahne', 'object_needed'),
    'u5x_c05': ('sahne', 'room'),
    'u5x_c07': ('sahne', 'room'),
    'u5x_c13': ('yungul', 'call'),
    'u5x_c15': ('yungul', 'give_chat'),
    # --- U6
    'u6d1_c02': ('sahne', 'action_cue'),      # give the pen back at the door
    'u6d1_c06': ('sahne', 'object_needed'),   # teapot and coffee pot on the table
    'u6d1_c11': ('sahne', 'object_needed'),   # your cup is full
    'u6d2_c05': ('sahne', 'object_needed'),   # milk jug shown
    'u6d2_c09': ('sahne', 'object_needed'),   # sugar offered
    'u6d4_c03': ('yungul', 'role_card'),      # hunger shown by icon
    'u6d4_c08': ('sahne', 'object_needed'),   # cheese offered on a tray
    'u6d4_c10': ('sahne', 'object_needed'),   # water or juice offered
    'u6d4_c06': ('sahne', 'tray'),
    'u6d5_c07': ('sahne', 'object_needed'),   # everything is already on the table
    'u6d6_c02': ('sahne', 'object_needed'),   # grandmother's soup
    'u6d6_c04': ('sahne', 'two_people'),      # grandma + İlora watch you taste
    'u6d6_c10': ('sahne', 'two_people'),      # show grandma what to do
    'u6d6_c11': ('yungul', 'role_card'),
    'u6d7_c04': ('yungul', 'give_chat'),
    'u6d7_c06': ('yungul', 'icon_cards'),
    'u6d7_c07': ('yungul', 'role_card'),
    'u6d8_c04': ('yungul', 'role_card'),
    'u6d8_c06': ('yungul', 'role_card'),
    'u6d8_c10': ('sahne', 'tray'),
    'u6x_c12': ('sahne', 'two_people'),       # show grandma the dish
}

# R1.kime rows that happen in a physical scene (people present). Others are chat-based.
R1_KIME_SCENE = {
    'd4_c02', 'd5_c06', 'd6_c06', 'd7_c09', 'd8_c06', 'u1x_c06', 'u1x_c08', 'u2d4_c16', 'u2d5_c13',
    'u2d7b_c12', 'u3d2b_c17', 'u3d3a_c07', 'u3d3b_c13', 'u3d6_c14', 'u3x_c06', 'u4d1_c14',
    'u4d2a_c09', 'u4d2a_c13', 'u4d2b_c16', 'u4d3_c16', 'u4d5_c03', 'u4d6_c03', 'u4d7_c05', 'u4d8_c06',
    'u4x_c15', 'u5d1_c24', 'u5d5_c25', 'u5d6_c06', 'u6d6_c09',
}
# R1.hara rows whose target is a place, objects, a map or a photo board.
R1_HARA_SCENE = {
    'u1x_c14', 'u2d1a_c09', 'u2d5_c09', 'u2d7a_c03', 'u2d7a_c17', 'u2x_c10', 'u3d1_c15', 'u3d2a_c11',
    'u3d3b_c14', 'u3d5a_c07', 'u3d6_c07', 'u3x_c08', 'u3x_c14', 'u4d1_c16', 'u4d2b_c14', 'u4d3_c07',
    'u4d4_c03', 'u4d6_c17', 'u4x_c14', 'u5d1_c05', 'u5d3_c06', 'u5d4_c23', 'u5d5_c06', 'u5d5_c22',
    'u5d7_c06', 'u5d8_c05', 'u5d8_c12', 'u5x_c06', 'u6d3_c05', 'u6d5_c09', 'u6x_c12',
}
# S2.sec rows where the choice is a physical object / person in a place.
S2_SEC_SCENE = {
    'd3_c10', 'u1x_c05', 'u3d1_c16', 'u3d4_c12', 'u3d6_c15', 'u3d8_c08', 'u3x_c09', 'u4d1_c09',
    'u4d4_c11', 'u4d6_c09', 'u5d1_c21', 'u5d2_c04', 'u5d3_c11', 'u5d4_c04', 'u5d5_c08',
}
# W1.sekil rows where the photo itself carries information the text does not give.
W1_SEKIL_SCENE = {'u4d7_c07', 'u4d8_c13'}

MAP_WORDS = re.compile(r'xəritə', re.I)
ALBUM_WORDS = re.compile(r'albom|şəkillər|ailə şəkli|şəklə toxun|çərçivə', re.I)
ROOM_WORDS = re.compile(r'otaq|otağ|yerinə toxun', re.I)
SHELF_WORDS = re.compile(r'\brəf(?!iq)', re.I)


def decide(t):
    tid, mode = t['id'], t['mode'].split()[0]
    sit = t['situation']
    if tid in OVERRIDE:
        return OVERRIDE[tid]
    # W1
    if mode == 'W1.forma':
        return 'sekilsiz', 'forma'
    if mode == 'W1.qaralama':
        return 'sekilsiz', 'qaralama'
    if mode == 'W1.sesli':
        return 'yungul', 'voice'
    if mode == 'W1.xeber':
        return 'yungul', 'relay'
    if mode == 'W1.sekil':
        if tid in W1_SEKIL_SCENE:
            return 'sahne', 'photo_caption_people'
        return 'yungul', 'photo_caption_light'
    if mode.startswith('W1.'):
        return 'yungul', 'chat'
    # R1
    if mode == 'R1.cavabsiz':
        return 'yungul', 'unanswered'
    if mode == 'R1.son':
        return 'yungul', 'latest_chat'
    if mode == 'R1.kime':
        if tid in R1_KIME_SCENE:
            if 'albom' in sit.lower() or 'ailə şəkl' in sit or ('şəkl' in sit and t['unit'] == 'U4' and 'ad gün' not in sit.lower()):
                return 'sahne', 'album'
            if 'komiks' in sit.lower() or 'kadr' in sit:
                return 'sahne', 'comic'
            if 'balon' in sit:
                return 'sahne', 'balloons_people'
            return 'sahne', 'notes_people'
        return 'yungul', 'give_chat'
    if mode == 'R1.hara':
        if tid in R1_HARA_SCENE:
            if MAP_WORDS.search(sit):
                return 'sahne', 'map'
            if SHELF_WORDS.search(sit):
                return 'sahne', 'shelf'
            if ROOM_WORDS.search(sit):
                return 'sahne', 'room'
            if 'şəkil' in sit or 'albom' in sit.lower():
                return 'sahne', 'album'
            return 'sahne', 'objects_tap'
        if 'balon' in sit or 'Söhbəti oxu' in sit:
            return 'yungul', 'comic_light'
        return 'yungul', 'latest_chat'
    # L1
    if mode == 'L1.qeyd':
        return 'sekilsiz', 'dict'
    if mode in ('L1.kime', 'L1.hazirla'):
        return 'sahne', 'people_give' if mode == 'L1.kime' else 'tray'
    if mode in ('L1.tap', 'L1.ferq', 'L1.qerar'):
        if MAP_WORDS.search(sit):
            return 'sahne', 'map'
        if SHELF_WORDS.search(sit):
            return 'sahne', 'shelf'
        if 'albom' in sit.lower() or 'şəkl' in sit:
            return 'sahne', 'album'
        if ROOM_WORDS.search(sit):
            return 'sahne', 'room'
        n_people = len({p['role'] for p in t['partners']})
        if re.search(r'üç nəfər|üç qonaq|üç yoldaş|üç tanış|adama toxun|kimə|ona toxun', sit) or n_people >= 3:
            return 'sahne', 'people_tap'
        return 'sahne', 'objects_tap'
    # S2 / S3
    if mode == 'S2.sec':
        if tid in S2_SEC_SCENE:
            return 'sahne', 'table_top'
        return 'yungul', 'card_choice'
    if mode == 'S2.qeyd':
        return 'yungul', 's2_note'
    if mode == 'S2.hazirla':
        return 'sahne', 'table_top'
    if mode.startswith('S3.'):
        return 'yungul', 's3'
    # S1
    if mode == 'S1.sekil':
        return 'yungul', 'role_card'
    if mode.startswith('S1.'):
        if re.search(r'zəng|Video', sit):
            return 'yungul', 'call'
        if re.search(r'kartında|kartı|rol kartı|düşüncə balonu|ikon', sit):
            return 'yungul', 'role_card'
        if re.search(r'şəkl|albom', sit) and t['unit'] == 'U4':
            return 'yungul', 'photo_card'
        return 'yungul', 'one_partner'
    raise ValueError(f'unhandled mode {mode} for {tid}')


# ---------------------------------------------------------------- figures

HELPERS_F = ['glasses', 'bun']      # strangerF: woman ~40 (voices.ts) -> glasses (40s), bun (50s)
HELPERS_M = ['cafeman', 'curly']    # strangerM: man ~40 -> cafeman (30s), curly (20s)
CANON = {'girl': 'ilora', 'boy': 'lamir', 'friend': 'tessa'}
# A canon name counts as "present" only in a non-genitive form: "Tessanın qapısı" (Tessa's door)
# does not put Tessa on screen, "Tessaya", "Tessa ilə", "Tessa" do.
PRESENT_RE = {
    'ilora': re.compile(r'İlora(?!nın|gil)'),
    'lamir': re.compile(r'Lamir(?!in)'),
    'tessa': re.compile(r'Tessa(?!nın)'),
}
CHAT_F = re.compile(r'(Qonşu|qonşu|tanış|Bir|bir|Yeni|yeni) (qız|qadın|xanım)|qadın yazdı')
CHAT_M = re.compile(r'(Qonşu|qonşu|Bir|bir|Yeni|yeni|tanımadığın) (oğlan|kişi)|direktoru kişi')

# Rows whose people cannot be read from voices or text: written by hand from the map's visual field.
FIG_OVERRIDE = {
    'd4_c02': 'glasses_talk|curly_neutral|cafeman_neutral',
    'd5_c04': 'ilora_thanks|lamir_smile|new:pose_hold_item',
    'd5_c06': 'cafeman_talk|glasses_neutral|curly_neutral',
    'd6_c06': 'cafeman_talk|glasses_neutral|curly_neutral|new:pose_hand_up',
    'd6_c07': 'ilora_talk|cafeman_neutral|new:pose_back_turned',
    'd6_c12': 'ilora_puzzled|new:pose_foot_hurt',
    'd7_c09': 'lamir_talk|lamir_puzzled',
    'd8_c06': 'curly_neutral|cafeman_neutral|glasses_neutral',
    'u1x_c06': 'glasses_neutral|curly_neutral|bun_neutral|new:pose_street_3',
    'u1x_c08': 'cafeman_neutral|glasses_neutral|curly_neutral|new:pose_hold_item',
    'u1x_c14': 'glasses_talk|cafeman_talk',
    'u2d5_c13': 'glasses_neutral|cafeman_neutral',
    'u3d2b_c17': 'glasses_neutral|bun_neutral|cafeman_neutral',
    'u3d3a_c07': 'glasses_neutral|cafeman_neutral|curly_neutral',
    'u3d3b_c13': 'glasses_neutral|bun_neutral|curly_neutral',
    'u3d6_c14': 'glasses_neutral|bun_neutral|cafeman_neutral|curly_neutral',
    'u3x_c06': 'glasses_neutral|bun_neutral|cafeman_neutral|curly_neutral',
    'u3d5a_c03': 'cafeman_talk|curly_neutral|glasses_neutral',
    'u3d5a_c07': 'ilora_smile|cafeman_neutral|glasses_neutral',
    'u3x_c08': 'curly_neutral|cafeman_neutral|glasses_neutral|bun_neutral',
    'u3d8_c08': 'glasses_talk|bun_neutral',
    'u3x_c09': 'glasses_talk|bun_neutral',
    'u4d1_c14': 'ilora_smile|lamir_talk|curly_neutral',
    'u4d1_c15': 'glasses_talk|curly_neutral',
    'u4d1_c09': 'glasses_talk|bun_neutral',
    'u4x_c02': 'glasses_talk|bun_neutral',
    'u4d6_c03': 'ilora_talk|lamir_talk|glasses_talk|new:grandpa',
    'u4d7_c07': '',
    'u4d8_c13': '',
    'u5d6_c06': 'ilora_talk|lamir_talk|tessa_listen',
    'u5d6_c11': 'lamir_puzzled|ilora_talk|tessa_listen',
    'u6d5_c09': 'bun_talk|cafeman_neutral',
    'u6d6_c09': 'ilora_smile|tessa_thanks|bun_neutral|new:grandma',
    'u6d6_c10': 'ilora_smile|tessa_thanks|new:grandma',
    'u6x_c12': 'ilora_listen|new:grandma',
    'u2d1a_c03': 'glasses_talk|cafeman_talk',
    'u5d3_c24': 'ilora_thanks',
    'u5d3_c28': 'ilora_thanks',
    'u5d4_c26': 'ilora_thanks',
    'u5d4_c09': 'bun_talk|new:pose_search_pockets',
    'u5x_c02': 'tessa_talk|new:pose_pointing',
    'u5x_c07': 'lamir_think',
}
HOLD_RE = re.compile(r'göstər|uzad|təklif|tökür|süz|götürüb|gətirir|verir')


def canon_state(lines, tag):
    """Pick one of the 8 drawn states for a canon character from what they say."""
    if not lines:
        return 'listen' if tag == 'sahne' else 'neutral'
    first = lines[0]
    if re.search(r'Sorry\?|again|slowly|Hiwhat|Hello how', first, re.I):
        return 'puzzled'
    if re.search(r"Where's my|Where are my", first):
        return 'think'
    if re.search(r'^(Thank|Thanks)', first):
        return 'thanks'
    if re.search(r'^(Bye|Goodbye|OK, bye)', first):
        return 'bye'
    if re.search(r'Nice|Great|Me too', first) and len(lines) == 1:
        return 'smile'
    return 'talk'


# Lessons where the stranger woman is drawn as 'bun' first (variety: one face per lesson, not 'glasses' everywhere).
# Both helpers are women; voice strangerF (~40) fits 'glasses' (40s) and 'bun' (50s).
BUN_FIRST_LESSONS = {'d2', 'd4', 'd6', 'd8'}


def helper_pick(sit, gender, used, lesson=None):
    """Choose a stranger figure of the right gender: older woman -> bun, young man -> curly."""
    pool = list(HELPERS_F if gender == 'F' else HELPERS_M)
    if gender == 'F' and lesson in BUN_FIRST_LESSONS and not re.search(r'\bqız|gənc', sit):
        pool = ['bun', 'glasses']   # a 'qız' (young woman) stays with the younger helper
    if gender == 'F' and re.search(r'qonşu (qadın|xanım)|Qonşu (qadın|xanım)|nənə|katib|xanım', sit):
        pool = ['bun', 'glasses']
    if gender == 'M' and re.search(r'oğlan|tələbə|gənc', sit):
        pool = ['curly', 'cafeman']
    for h in pool:
        if h not in used:
            return h
    return None


def figures_for(t, tag, key):
    if tag == 'sekilsiz':
        return []
    if t['id'] in FIG_OVERRIDE:
        v = FIG_OVERRIDE[t['id']]
        return v.split('|') if v else []
    sit = t['situation']
    roles = {}
    for p in t['partners']:
        roles.setdefault(p['role'], []).append(p['text'])
    figs, used = [], set()
    present = {}
    for role, lines in roles.items():
        if role in CANON:
            present[CANON[role]] = lines
    # named canon without a voice: on screen in scenes; in light screens only as the chat partner
    if tag == 'sahne' or not roles:
        for name, rx in PRESENT_RE.items():
            if name not in present and rx.search(sit):
                present[name] = []
    for name, lines in present.items():
        figs.append(f'{name}_{canon_state(lines, tag)}')
    for role, g in (('strangerF', 'F'), ('strangerM', 'M')):
        if role in roles:
            h = helper_pick(sit, g, used, t['lesson'])
            if h:
                used.add(h)
                figs.append(f'{h}_talk')
            else:
                figs.append(f'new:helper_extra_{g}')
    if tag == 'yungul' and not roles and not present:
        if CHAT_F.search(sit):
            h = helper_pick(sit, 'F', used, t['lesson'])
            figs.append(f'{h}_neutral')
        elif CHAT_M.search(sit):
            h = helper_pick(sit, 'M', used)
            figs.append(f'{h}_neutral')
    if tag == 'sahne':
        m = re.search(r'(üç|dörd|iki) (nəfər|qonaq|yoldaş|tanış|adam|dost|üzv|yolçu)', sit)
        want = {'iki': 2, 'üç': 3, 'dörd': 4}[m.group(1)] if m else 0
        while len(figs) < want:
            g = 'F' if len([f for f in figs if f.split('_')[0] in ('glasses', 'bun')]) <= \
                len([f for f in figs if f.split('_')[0] in ('cafeman', 'curly')]) else 'M'
            h = helper_pick(sit, g, used, t['lesson']) or helper_pick(sit, 'M' if g == 'F' else 'F', used, t['lesson'])
            if not h:
                figs.append('new:helper_extra')
                continue
            used.add(h)
            figs.append(f'{h}_neutral')
        if re.search(r'[Nn]ənə', sit):
            figs.append('new:grandma')
        if re.search(r'kiçik oğlan|kiçik qız|uşaq', sit):
            figs.append('new:child')
        if key in ('object_needed', 'action_cue') and figs and HOLD_RE.search(sit):
            figs.append('new:pose_hold_item')
    return figs


# ---------------------------------------------------------------- props

# (regex, art id, may the map's visual field trigger it too?)
PROP_RULES = [
    (r'çaydan|çaynik|[Tt]eapot', 'teapot', True),
    (r'qəhvədan', 'new:coffee_pot', True),
    (r'süd qabı|südü|südlü|Milk\?|süd tök|\bsüd\b', 'milk_jug', True),
    (r'şəkər|Sugar', 'sugar_bowl', True),
    (r'pendir|Cheese', 'cheese', True),
    (r'kruassan|[Cc]roissant', 'croissant', True),
    (r'stəkan su|\bsu\b|suyu|[Ww]ater|Boğazın quruyub|thirsty', 'water_glass', True),
    (r'qəhvə|[Cc]offee', 'coffee_black', True),
    (r'\bçay\b|\bçayı|\bçayın|\bçayları|\bTea\b|\btea\b|fincan', 'tea_cup', True),
    (r'\baçar|\b[Kk]eys?\b', 'keys', True),
    (r'\btelefon|\b[Pp]hone\b', 'phone', True),
    (r'çətir|[Uu]mbrella', 'umbrella', True),
    (r'çanta|\b[Bb]ag\b', 'backpack', True),
    (r'dəftər|[Nn]otebook', 'notebook', True),
    (r'kağız|\bqeydlər|\bqeydi\b|qeyd yazıb|\byazıları\b|\byazılar\b|\bhər yazını', 'note_folded', False),
    (r'vizit kartı|business card', 'business_card', True),
    (r'e-poçt|\b[Ee]mail', 'envelope', False),
    (r'bərkit|sancaq|\btax\b|taxmaq', 'pushpin', False),
    (r'qələm|\b[Pp]ens?\b', 'new:pen', True),
    (r'kitab|\b[Bb]ooks?\b', 'new:book', True),
    (r'noutbuk|laptop', 'new:laptop', True),
    (r'pul kisə|[Ww]allet', 'new:wallet', True),
    (r'ayaqqabı|[Ss]hoes', 'new:shoes', True),
    (r'gödəkcə|palto', 'new:coat', True),
    (r'eynək|\bglasses\b', 'new:glasses_item', True),
    (r'şarj|[Cc]harger', 'new:charger', True),
    (r'\bqutu|\bbox\b', 'new:box', True),
    (r'çörək|\b[Bb]read\b', 'new:bread', True),
    (r'şirə|[Jj]uice', 'new:juice', True),
    (r'şorba|[Ss]oup', 'new:soup_bowl', True),
    (r'salat|[Ss]alad', 'new:salad', True),
    (r'sendviç|[Ss]andwich', 'new:sandwich', True),
    (r'\balma|[Aa]pples?|portağal|[Oo]ranges?|banan|meyvə', 'new:fruit_set', True),
    (r'torba', 'new:shopping_bag', True),
    (r'\btort|\b[Cc]ake\b|şam rəqəm|\d+ şam|şamlı', 'new:cake', True),
    (r'boşqab', 'new:plate', True),
    (r'çamadan', 'new:suitcase', True),
    (r'ad kart|ad nişan|klub nişan', 'new:name_badge', True),
    (r'\bbilet', 'new:ticket', True),
    (r'pasport', 'new:passport', True),
    (r'bayraq', 'kod:flag_badges', True),
    (r'açıqca', 'new:postcard', True),
    (r'metro kartı', 'new:metro_card', True),
    (r'avtobus', 'new:bus', False),
    (r'dolab', 'new:locker_wall', False),
    (r'\blift', 'new:lift_panel', False),
    (r'qapı(lar|ya)|qapını döy|üç qapı', 'new:door', False),
    (r'hantel|çəkini', 'new:dumbbell_rack', True),
    (r'\bmat(lar|ına)', 'new:gym_mats', False),
    (r'vaqon', 'new:train_cars', False),
    (r'stetoskop|ağ xalat|dəbilqə|iş əşyası|peşə|\bişini|\bişi\b|həkim', 'new:job_items', True),
    (r'Big Ben|Alov|Brandenburq|qüllə', 'new:city_landmarks', True),
]
PHOTO_RE = re.compile(r'şəkil|şəkl|albom|foto', re.I)
PHONE_CHANNEL = re.compile(r'telefonda|telefonunda|telefonundakı|zəng|telefonla')
PHONE_OBJECT = re.compile(r"telefonunu|telefonun yeri|Where's my phone|telefon kimdədir|3 telefon|telefonu sahibinə|telefonun enerjisi|telefonunun şarjı|telefon qalıb|telefonu")


def props_for(t, tag):
    if tag == 'sekilsiz':
        return []
    sit = t['situation'] + ' ' + ' '.join(p['text'] for p in t['partners'])
    vis = t['visual']
    out = []
    for rx, prop, from_vis in PROP_RULES:
        if (re.search(rx, sit) or (from_vis and re.search(rx, vis))) and prop not in out:
            out.append(prop)
    if 'tea_cup' in out and 'coffee_black' in out and not re.search(r'\bçay|\b[Tt]ea\b', sit + vis):
        out.remove('tea_cup')
    if 'milk_jug' in out and 'coffee_black' in out:
        out.append('coffee_milk')
    if 'phone' in out and PHONE_CHANNEL.search(t['situation']) and not PHONE_OBJECT.search(sit):
        out.remove('phone')      # the phone is only the channel, not an object to show
    if t['unit'] == 'U4' and PHOTO_RE.search(t['situation']):
        out.append('new:family_photos')
    if 'new:glasses_item' in out and t['unit'] != 'U5':
        out.remove('new:glasses_item')
    return out


# ---------------------------------------------------------------- background (sahne only)

BG_RULES = [
    (r'otel', 'new:bg_hotel'),
    (r'dayanacaq|dayanacağ', 'new:bg_bus_stop'),
    (r'idman zal|\bzal(da|ın)\b|məşqçi', 'new:bg_gym'),
    (r'hava liman|pasport nəzarəti|tablo', 'new:bg_airport'),
    (r'qatar', 'new:bg_train'),
    (r'ziyafət|qonaqlıq|ad gün', 'bg_party_room'),
    (r'hostelin mətbəx', 'bg_kitchen_table'),
    (r'bazar', 'new:bg_market'),
    (r'piştaxta|kassada|kassa|vitrin', 'new:bg_cafe_counter'),
    (r'kafe', 'bg_cafe_table'),
    (r'mətbəx|süfrə|ailə yeməyi', 'bg_kitchen_table'),
    (r'hostel', 'new:bg_hostel_reception'),
    (r'dil klub|dil masas|dil mübadiləsi|klub', 'new:bg_language_club'),
    (r'ofis(?!iant)|iş otağ', 'new:bg_office'),
    (r'küçə|park', 'new:bg_street'),
    (r'kurs|sinif|dərs|dəhliz|qarderob', 'bg_course_morning'),
    (r'qapı', 'new:bg_home_door'),
    (r'masada|masanın', 'bg_kitchen_table'),
]
NO_BG_KEYS = {'album', 'comic', 'video_grid', 'photo_caption_people'}
BG_OVERRIDE = {
    'u5d1_c29': 'kod:DrawnScene_table', 'u5d1_c05': 'kod:DrawnScene_table',
    'u5d2_c04': 'bg_cafe_table', 'u5d2_c05': 'bg_cafe_table', 'u5d2_c08': 'bg_cafe_table',
    'u5d6_c04': 'bg_course_morning', 'u6d5_c07': 'bg_cafe_table', 'u6d1_c04': 'bg_kitchen_table',
    'u6d1_c09': 'bg_kitchen_table', 'u6d2_c08': 'bg_kitchen_table', 'u6d2_c07': 'bg_kitchen_table',
    'u3x_c11': 'kod:CountryMap', 'u2d1a_c05': 'new:bg_hotel', 'u2d1a_c10': 'new:bg_hotel',
    'u2d1b_c05': 'new:bg_bus_stop', 'u5d3_c28': 'kod:DrawnScene_room', 'u5d3_c24': 'kod:DrawnScene_room',
    'u5d4_c26': 'kod:DrawnScene_room', 'd6_c12': '', 'd5_c11': 'bg_course_morning',
    'u6d4_c06': 'bg_kitchen_table', 'u6d8_c10': 'new:bg_cafe_counter',
    'u1x_c08': 'new:bg_office',   # office scene with three speech balloons, not a home room
    'u2d5_c09': '', 'u2x_c10': '',   # corridor doors are drawn in code, no background picture
}


def az_lower(s):
    return s.replace('İ', 'i').replace('I', 'ı').lower()


def bg_for(t, tag, key):
    if tag != 'sahne':
        return ''
    if t['id'] in BG_OVERRIDE:
        return BG_OVERRIDE[t['id']]
    if key in NO_BG_KEYS:
        return ''
    sit = az_lower(t['situation'])
    if key == 'map' or 'xəritə' in sit:
        if re.search(r'klub|divar', sit):
            return 'new:map_club_wall'
        if t['unit'] == 'U5':
            return 'new:map_city'
        return 'kod:CountryMap'
    if key == 'shelf' or re.search(r'\brəf(?!iq)', sit):
        return 'kod:DrawnScene_shelf'
    if key == 'room' or re.search(r'\botaq|\botağ', sit):
        return 'kod:DrawnScene_room'
    for rx, bg in BG_RULES:
        if re.search(rx, sit):
            return bg
    return ''


# ---------------------------------------------------------------- run

def build():
    rows = []
    for t in load_tasks():
        tag, key = decide(t)
        figs = figures_for(t, tag, key)
        props = props_for(t, tag)
        bg = bg_for(t, tag, key)
        rows.append({
            'id': t['id'], 'unit': t['unit'], 'lesson': t['lesson'], 'order': t['order'],
            'screen': t['screen'], 'mode': t['mode'].split()[0], 'tag': tag,
            'figures': '|'.join(figs), 'props': '|'.join(props), 'bg': bg,
            'reason': REASON[key], '_key': key,
        })
    return rows


def main():
    rows = build()
    out = os.path.join(OUT_DIR, 'B_vizual_teq.csv')
    cols = ['id', 'unit', 'lesson', 'order', 'screen', 'mode', 'tag', 'figures', 'props', 'bg', 'reason']
    with open(out, 'w', encoding='utf-8', newline='') as f:
        w = csv.DictWriter(f, fieldnames=cols, extrasaction='ignore', lineterminator='\n')
        w.writeheader()
        w.writerows(rows)
    from collections import Counter
    c = Counter(r['tag'] for r in rows)
    print(out, len(rows), dict(c), {k: round(100 * v / len(rows), 1) for k, v in c.items()})


if __name__ == '__main__':
    main()
