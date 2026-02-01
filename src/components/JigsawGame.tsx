import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { COLORS, FONT_SIZES, FONTS, SPACING, ANIMATION } from '../constants/theme';

const { width } = Dimensions.get('window');
const GRID_SIZE = 3;
const PUZZLE_SIZE = width - SPACING.xl * 2;
const PIECE_SIZE = PUZZLE_SIZE / GRID_SIZE;

interface JigsawGameProps {
  onComplete: () => void;
}

interface PuzzlePiece {
  id: number;
  currentPos: number;
  correctPos: number;
  isEdge: boolean;
  isPlaced: boolean;
  label: string;
}

// Create puzzle pieces representing Bible overview concepts
const createPieces = (): PuzzlePiece[] => {
  const labels = [
    'Eden', 'Expulsion', 'Election',
    'Exodus', 'Empire', 'Exile',
    'Ezra', 'Expectation', 'Emmanuel'
  ];

  // Shuffle positions
  const positions = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  for (let i = positions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [positions[i], positions[j]] = [positions[j], positions[i]];
  }

  return labels.map((label, index) => ({
    id: index,
    currentPos: positions[index],
    correctPos: index,
    isEdge: index === 0 || index === 2 || index === 6 || index === 8 || // corners
            index === 1 || index === 3 || index === 5 || index === 7, // edges
    isPlaced: false,
    label,
  }));
};

export default function JigsawGame({ onComplete }: JigsawGameProps) {
  const [phase, setPhase] = useState<'intro' | 'edges' | 'fill' | 'done'>('intro');
  const [pieces, setPieces] = useState<PuzzlePiece[]>(createPieces);
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);

  const handleStart = () => {
    setPhase('edges');
  };

  const handlePiecePress = (pieceId: number) => {
    if (selectedPiece === null) {
      setSelectedPiece(pieceId);
    } else {
      // Swap pieces
      setPieces((prev) => {
        const newPieces = [...prev];
        const piece1 = newPieces.find((p) => p.id === selectedPiece)!;
        const piece2 = newPieces.find((p) => p.id === pieceId)!;

        const tempPos = piece1.currentPos;
        piece1.currentPos = piece2.currentPos;
        piece2.currentPos = tempPos;

        // Check if correctly placed
        piece1.isPlaced = piece1.currentPos === piece1.correctPos;
        piece2.isPlaced = piece2.currentPos === piece2.correctPos;

        return newPieces;
      });
      setSelectedPiece(null);

      // Check completion
      setTimeout(() => {
        const allPlaced = pieces.every((p) => p.currentPos === p.correctPos);
        if (allPlaced) {
          setPhase('done');
          setTimeout(onComplete, 1000);
        } else if (phase === 'edges') {
          const edgesPlaced = pieces
            .filter((p) => p.isEdge)
            .every((p) => p.currentPos === p.correctPos);
          if (edgesPlaced) {
            setPhase('fill');
          }
        }
      }, 100);
    }
  };

  const handleAutoComplete = () => {
    setPieces((prev) =>
      prev.map((piece) => ({
        ...piece,
        currentPos: piece.correctPos,
        isPlaced: true,
      }))
    );
    setPhase('done');
    setTimeout(onComplete, 1500);
  };

  const getPositionStyle = (pos: number) => {
    const row = Math.floor(pos / GRID_SIZE);
    const col = pos % GRID_SIZE;
    return {
      top: row * PIECE_SIZE,
      left: col * PIECE_SIZE,
    };
  };

  if (phase === 'intro') {
    return (
      <Animated.View entering={FadeIn} style={styles.container}>
        <Text style={styles.title}>Jigsaw Puzzle</Text>
        <Text style={styles.instruction}>
          Put the pieces together — start with the edges, then fill in the rest.
        </Text>
        <Text style={styles.hint}>
          Tap two pieces to swap them.
        </Text>
        <TouchableOpacity style={styles.button} onPress={handleStart}>
          <Text style={styles.buttonText}>Start Puzzle</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <Animated.View entering={FadeIn} style={styles.container}>
      <Text style={styles.phaseLabel}>
        {phase === 'edges'
          ? 'Place the edge pieces first'
          : phase === 'fill'
          ? 'Now fill in the rest'
          : 'Complete!'}
      </Text>

      <View style={styles.puzzleContainer}>
        {pieces.map((piece) => {
          const posStyle = getPositionStyle(piece.currentPos);
          const isSelected = selectedPiece === piece.id;
          const showHint =
            phase === 'edges' && piece.isEdge && !piece.isPlaced;

          return (
            <TouchableOpacity
              key={piece.id}
              style={[
                styles.piece,
                posStyle,
                piece.isPlaced && styles.piecePlaced,
                isSelected && styles.pieceSelected,
                showHint && styles.pieceHint,
              ]}
              onPress={() => handlePiecePress(piece.id)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.pieceLabel,
                  piece.isPlaced && styles.pieceLabelPlaced,
                ]}
              >
                {piece.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {phase !== 'done' && (
        <Animated.View entering={FadeInUp.delay(2000)} style={styles.skipContainer}>
          <TouchableOpacity onPress={handleAutoComplete}>
            <Text style={styles.skipText}>Show completed puzzle</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xxl,
    ...FONTS.bold,
    marginBottom: SPACING.md,
  },
  instruction: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.body,
    ...FONTS.regular,
    textAlign: 'center',
    marginBottom: SPACING.sm,
    lineHeight: FONT_SIZES.body * 1.5,
    paddingHorizontal: SPACING.lg,
  },
  hint: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.sm,
    ...FONTS.regular,
    marginBottom: SPACING.xl,
  },
  phaseLabel: {
    color: COLORS.gold,
    fontSize: FONT_SIZES.lg,
    ...FONTS.semibold,
    marginBottom: SPACING.md,
    letterSpacing: 1,
  },
  puzzleContainer: {
    width: PUZZLE_SIZE,
    height: PUZZLE_SIZE,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    position: 'relative',
  },
  piece: {
    position: 'absolute',
    width: PIECE_SIZE - 4,
    height: PIECE_SIZE - 4,
    margin: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  piecePlaced: {
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    borderColor: COLORS.gold,
  },
  pieceSelected: {
    borderColor: COLORS.accent,
    borderWidth: 3,
    backgroundColor: 'rgba(233, 69, 96, 0.2)',
  },
  pieceHint: {
    borderColor: COLORS.gold,
    borderStyle: 'dashed',
  },
  pieceLabel: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.sm,
    ...FONTS.semibold,
    textAlign: 'center',
  },
  pieceLabelPlaced: {
    color: COLORS.gold,
  },
  button: {
    backgroundColor: COLORS.gold,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: 12,
  },
  buttonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.body,
    ...FONTS.semibold,
  },
  skipContainer: {
    marginTop: SPACING.xl,
  },
  skipText: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.sm,
    ...FONTS.medium,
    textDecorationLine: 'underline',
  },
});
