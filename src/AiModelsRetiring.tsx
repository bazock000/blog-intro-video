import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const NAVY = '#10263d';
const ORANGE = '#f29a38';
const CYAN = '#8ed7df';
const FONT = '"Noto Sans CJK JP", sans-serif';

type TimelineItem = {
  readonly date: string;
  readonly model: string;
  readonly status: string;
  readonly highlight?: boolean;
};

type CautionItem = {
  readonly no: string;
  readonly title: string;
  readonly detail: string;
};

const TIMELINE_ITEMS: readonly TimelineItem[] = [
  {
    date: '11月30日',
    model: 'Claude Sonnet 4.5',
    status: '終了済み',
  },
  {
    date: '12月11日',
    model: 'GPT-5系・o3系',
    status: 'API提供 終了',
    highlight: true,
  },
  {
    date: '12月15日',
    model: 'ファインチューニング\n新規ジョブ',
    status: '終了予定',
  },
];

const CAUTION_ITEMS: readonly CautionItem[] = [
  {
    no: '01',
    title: '対応は12月11日まで',
    detail: '仕組みに組み込んだ人は要確認',
  },
  {
    no: '02',
    title: '料金は最大4倍',
    detail: 'gpt-5-mini の代替は入力4倍・出力2.5倍',
  },
  {
    no: '03',
    title: '結果は変わりうる',
    detail: 'モデルが替われば、同じ指示でも結果が変わる',
  },
];

const FadeSlideBlock: React.FC<{
  readonly delaySeconds?: number;
  readonly durationSeconds?: number;
  readonly fromY?: number;
  readonly withScale?: boolean;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
}> = ({
  delaySeconds = 0,
  durationSeconds = 0.65,
  fromY = 36,
  withScale = false,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = delaySeconds * fps;
  const end = (delaySeconds + durationSeconds) * fps;
  const easing = Easing.bezier(0.16, 1, 0.3, 1);

  return (
    <div
      style={{
        ...style,
        opacity: interpolate(frame, [start, end], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing,
        }),
        translate: interpolate(frame, [start, end], [`0px ${fromY}px`, '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing,
        }),
        scale: withScale
          ? interpolate(frame, [start, end], [0.95, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({damping: 200}),
              output: 'perceptual-scale',
            })
          : undefined,
      }}
    >
      {children}
    </div>
  );
};

const AccentBar: React.FC<{
  readonly delaySeconds?: number;
  readonly width?: number;
  readonly color?: string;
  readonly style?: React.CSSProperties;
}> = ({delaySeconds = 0, width = 140, color = ORANGE, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = delaySeconds * fps;
  const end = (delaySeconds + 0.6) * fps;

  return (
    <div
      style={{
        width,
        height: 8,
        borderRadius: 4,
        backgroundColor: color,
        transformOrigin: 'left center',
        ...style,
        scale: interpolate(frame, [start, end], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({damping: 200}),
          output: 'perceptual-scale',
        }),
      }}
    />
  );
};

/**
 * Scene 1 (0-5s):
 * ルール厳守: 1フレーム目がサムネイルになるため、アニメーションを一切使わない。
 */
const Scene1: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        background: 'linear-gradient(128deg, #0b1b2c 0%, #10263d 55%, #163756 100%)',
        justifyContent: 'center',
        padding: '0 140px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: -120,
          top: -120,
          width: 560,
          height: 560,
          borderRadius: '50%',
          border: '2px solid rgba(142, 215, 223, 0.16)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 60,
          bottom: -180,
          width: 440,
          height: 440,
          borderRadius: '50%',
          border: '2px solid rgba(242, 154, 56, 0.18)',
        }}
      />
      <div
        style={{
          display: 'inline-flex',
          alignSelf: 'flex-start',
          alignItems: 'center',
          gap: 16,
          padding: '10px 26px',
          borderRadius: 999,
          backgroundColor: 'rgba(142, 215, 223, 0.14)',
          border: '2px solid rgba(142, 215, 223, 0.45)',
          color: CYAN,
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: '0.16em',
        }}
      >
        AI MODEL NEWS
      </div>

      <div
        style={{
          marginTop: 40,
          color: '#ffffff',
          fontSize: 102,
          fontWeight: 800,
          lineHeight: 1.28,
          letterSpacing: '-0.01em',
        }}
      >
        12月に終わるAIモデル一覧
      </div>

      <div
        style={{
          marginTop: 36,
          color: '#d8e6f2',
          fontSize: 44,
          fontWeight: 600,
          lineHeight: 1.5,
        }}
      >
        GPT-5とo3は12月11日まで ／ Sonnet 4.5は終了済み
      </div>

      <div
        style={{
          marginTop: 52,
          display: 'flex',
          alignItems: 'center',
          gap: 28,
        }}
      >
        <div
          style={{
            width: 120,
            height: 8,
            borderRadius: 4,
            backgroundColor: ORANGE,
          }}
        />
        <div
          style={{
            color: ORANGE,
            fontSize: 38,
            fontWeight: 800,
            letterSpacing: '0.04em',
          }}
        >
          荒木 TECH note
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 2 (5-11s): Hook
 */
const Scene2: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        background: 'linear-gradient(135deg, #0d1d30 0%, #10263d 55%, #1c4166 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 150px',
      }}
    >
      <AccentBar delaySeconds={0.1} width={160} style={{marginBottom: 40, transformOrigin: 'center'}} />
      <FadeSlideBlock delaySeconds={0.15} durationSeconds={0.75} fromY={44} withScale>
        <div
          style={{
            color: '#ffffff',
            fontSize: 94,
            fontWeight: 800,
            lineHeight: 1.38,
          }}
        >
          主要AIモデルが、
          <br />
          12月に続々終了
        </div>
      </FadeSlideBlock>
      <FadeSlideBlock delaySeconds={1.0} durationSeconds={0.7} fromY={28}>
        <div
          style={{
            marginTop: 48,
            color: CYAN,
            fontSize: 46,
            fontWeight: 600,
            lineHeight: 1.6,
          }}
        >
          終了はAPI提供の話。
          <br />
          道具の裏側のモデルが入れ替わる
        </div>
      </FadeSlideBlock>
    </AbsoluteFill>
  );
};

const TimelineCard: React.FC<{
  readonly item: TimelineItem;
  readonly index: number;
}> = ({item, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = (0.55 + index * 0.65) * fps;
  const end = start + 0.7 * fps;
  const easing = Easing.bezier(0.16, 1, 0.3, 1);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#ffffff',
        borderRadius: 24,
        overflow: 'hidden',
        border: item.highlight ? `3px solid ${ORANGE}` : '2px solid #d5e0ea',
        boxShadow: '0 20px 48px rgba(16, 38, 61, 0.10)',
        opacity: interpolate(frame, [start, end], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing,
        }),
        translate: interpolate(frame, [start, end], ['0px 56px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing,
        }),
      }}
    >
      <div
        style={{
          backgroundColor: NAVY,
          padding: '28px 34px',
          borderBottom: `6px solid ${item.highlight ? ORANGE : CYAN}`,
        }}
      >
        <div
          style={{
            color: item.highlight ? ORANGE : CYAN,
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.2,
          }}
        >
          {item.date}
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: '38px 34px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 36,
        }}
      >
        <div
          style={{
            color: NAVY,
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1.4,
            whiteSpace: 'pre-line',
          }}
        >
          {item.model}
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            padding: '12px 28px',
            borderRadius: 12,
            backgroundColor: item.highlight ? ORANGE : '#e6eff6',
            color: item.highlight ? NAVY : NAVY,
            fontSize: 34,
            fontWeight: 800,
          }}
        >
          {item.status}
        </div>
      </div>
    </div>
  );
};

/**
 * Scene 3 (11-18s): 終了タイムライン（カード3枚を順に表示）
 */
const Scene3: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        backgroundColor: '#f3f6f9',
        justifyContent: 'center',
        padding: '0 100px',
      }}
    >
      <FadeSlideBlock delaySeconds={0} durationSeconds={0.55} fromY={24}>
        <div
          style={{
            color: ORANGE,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: '0.14em',
          }}
        >
          TIMELINE
        </div>
        <div
          style={{
            marginTop: 12,
            color: NAVY,
            fontSize: 74,
            fontWeight: 800,
            lineHeight: 1.25,
          }}
        >
          終了タイムライン
        </div>
      </FadeSlideBlock>

      <div
        style={{
          display: 'flex',
          gap: 32,
          marginTop: 52,
          minHeight: 420,
        }}
      >
        {TIMELINE_ITEMS.map((item, i) => (
          <TimelineCard key={item.date} item={item} index={i} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const CautionCard: React.FC<{
  readonly item: CautionItem;
  readonly index: number;
}> = ({item, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = (0.5 + index * 0.6) * fps;
  const end = start + 0.7 * fps;
  const easing = Easing.bezier(0.16, 1, 0.3, 1);

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        borderRadius: 24,
        borderTop: `12px solid ${ORANGE}`,
        padding: '40px 34px 44px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 24px 54px rgba(0, 0, 0, 0.28)',
        opacity: interpolate(frame, [start, end], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing,
        }),
        translate: interpolate(frame, [start, end], ['0px 52px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing,
        }),
      }}
    >
      <div
        style={{
          color: ORANGE,
          fontSize: 32,
          fontWeight: 800,
          letterSpacing: '0.08em',
        }}
      >
        POINT {item.no}
      </div>
      <div
        style={{
          marginTop: 18,
          color: NAVY,
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.35,
        }}
      >
        {item.title}
      </div>
      <div
        style={{
          marginTop: 26,
          color: '#344c63',
          fontSize: 36,
          fontWeight: 600,
          lineHeight: 1.55,
        }}
      >
        {item.detail}
      </div>
    </div>
  );
};

/**
 * Scene 4 (18-24s): 注意点（カード3枚）
 */
const Scene4: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        background: 'linear-gradient(132deg, #0b1c2e 0%, #10263d 55%, #163a5c 100%)',
        justifyContent: 'center',
        padding: '0 100px',
      }}
    >
      <FadeSlideBlock delaySeconds={0} durationSeconds={0.55} fromY={24}>
        <div
          style={{
            color: CYAN,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: '0.14em',
          }}
        >
          CHECKPOINTS
        </div>
        <div
          style={{
            marginTop: 12,
            color: '#ffffff',
            fontSize: 74,
            fontWeight: 800,
            lineHeight: 1.25,
          }}
        >
          押さえておきたい3つの注意点
        </div>
      </FadeSlideBlock>

      <div
        style={{
          display: 'flex',
          gap: 32,
          marginTop: 52,
          minHeight: 420,
        }}
      >
        {CAUTION_ITEMS.map((item, i) => (
          <CautionCard key={item.no} item={item} index={i} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 5 (24-30s): 締め
 */
const Scene5: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        background: 'linear-gradient(135deg, #0b1b2c 0%, #10263d 60%, #173a5a 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 120px',
      }}
    >
      <FadeSlideBlock delaySeconds={0} durationSeconds={0.65} fromY={32} withScale>
        <div
          style={{
            color: '#ffffff',
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.3,
          }}
        >
          全文はブログで
        </div>
      </FadeSlideBlock>

      <FadeSlideBlock delaySeconds={0.55} durationSeconds={0.65} fromY={24}>
        <div
          style={{
            marginTop: 48,
            padding: '24px 48px',
            borderRadius: 20,
            backgroundColor: 'rgba(142, 215, 223, 0.12)',
            border: '2px solid rgba(142, 215, 223, 0.45)',
            color: CYAN,
            fontSize: 38,
            fontWeight: 700,
            letterSpacing: '0.02em',
          }}
        >
          arakithechnote.com/blog/ai-models-retiring-december/
        </div>
      </FadeSlideBlock>

      <FadeSlideBlock delaySeconds={0.95} durationSeconds={0.6} fromY={20}>
        <div
          style={{
            marginTop: 52,
            display: 'inline-block',
            backgroundColor: ORANGE,
            color: NAVY,
            fontSize: 40,
            fontWeight: 800,
            padding: '18px 54px',
            borderRadius: 999,
            letterSpacing: '0.04em',
          }}
        >
          荒木 TECH note
        </div>
      </FadeSlideBlock>
    </AbsoluteFill>
  );
};

export const AiModelsRetiring: React.FC = () => {
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: NAVY}}>
      <Sequence from={0} durationInFrames={5 * fps}>
        <Scene1 />
      </Sequence>
      <Sequence from={5 * fps} durationInFrames={6 * fps}>
        <Scene2 />
      </Sequence>
      <Sequence from={11 * fps} durationInFrames={7 * fps}>
        <Scene3 />
      </Sequence>
      <Sequence from={18 * fps} durationInFrames={6 * fps}>
        <Scene4 />
      </Sequence>
      <Sequence from={24 * fps} durationInFrames={6 * fps}>
        <Scene5 />
      </Sequence>
    </AbsoluteFill>
  );
};
