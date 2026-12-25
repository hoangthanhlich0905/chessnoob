import type { TrackDefinition } from '@models/track.types';
import { mindsetUnit01 } from './unit-01';
import { mindsetUnit02 } from './unit-02';
import { mindsetUnit03 } from './unit-03';
import { mindsetUnit04 } from './unit-04';

export const mindsetTrack: TrackDefinition = {
  id: 'mindset',
  title: 'Lời Khuyên & Tâm Thế Kỳ Thủ',
  subtitle: 'Xây phương pháp học thông minh, quy trình soi ván thua & cái đầu lạnh trước khi nạp chuyên sâu',
  description:
    'Tiểu học phần 4 chương mở ngay 100% từ ngày đầu — giúp bạn tránh những cái bẫy phổ biến khiến 90% người tự học dậm chân tại chỗ, biết cách tận dụng Lichess/Chess.com để soi ván thua và giữ bản lĩnh thép trên bàn cờ.',
  units: [mindsetUnit01, mindsetUnit02, mindsetUnit03, mindsetUnit04],
};

export default mindsetTrack;
