// 1345 tactical puzzles sampled from the Lichess open puzzle database (CC0, database.lichess.org).
// Format: id|FEN|moves (UCI; first move is the opponent's)|rating|themes
export const PUZZLES = `
078kF|r7/5ppp/8/1pk5/2b5/5P2/P2R2PP/K1R5 w - - 2 32|a1b2 a8a2 b2b1 a2d2|697|skewer
0Evtx|6r1/pbb1k1rp/2p1p3/5p2/8/2N5/PPP2PPP/R2QR1K1 w - - 4 20|d1e2 g7g2 g1f1 g2g1|692|mateIn2
0NZNb|8/r4kpp/2n1pp2/2Nn4/3PP3/1R6/5PPP/6K1 w - - 1 29|e4d5 a7a1 b3b1 a1b1|651|backRankMate mateIn2
0c9BF|8/4ppkp/2r3p1/p7/2n5/5P1P/P4PK1/2RR4 w - - 0 30|d1d4 c4e3 f2e3 c6c1|699|discoveredAttack
0ibAq|4R3/kp6/p6r/8/1P5p/3n3P/P5P1/4R2K w - - 1 41|e1d1 d3f2 h1h2 f2d1|603|fork
0tq6W|R7/P7/8/8/6p1/6k1/r7/7K w - - 2 58|a8b8 a2a1 b8b1 a1b1|674|mateIn2
0wlzh|1rr3k1/5p1p/4p1p1/2Qb2q1/2B5/1P1R4/P4PPP/3R2K1 w - - 0 28|c5a5 g5g2|651|mateIn1
17TnK|r2qkb1r/1p1npppp/p4n2/1N1P4/Q1PP4/8/5PPP/R1B1K1NR b KQkq - 2 10|d7b6 b5c7|626|doubleCheck mateIn1
2Catt|rnbk1r2/p1pp2R1/1p2p1Bp/8/1QPP3p/K1P2P1q/P7/3R4 b - - 1 21|b8c6 b4f8|685|hangingPiece mateIn1
00R2A|2kr1b1R/p5p1/8/3P1p2/8/4B3/PPPK1P2/8 w - - 1 25|c2c4 f8b4 d2d3 d8h8|788|discoveredAttack
05VUp|5R2/p1p3rk/8/3P2qr/8/1P1Q4/P4KP1/8 b - - 6 42|h7h6 f8h8 g7h7 h8h7|744|mateIn2
062Zq|r4rk1/ppp2Rpp/2n5/4P3/2B5/2P2R1P/P1P3P1/6K1 b - - 0 18|c6e5 f7f8|716|doubleCheck mateIn1
06IFD|rnbq1b1r/5kp1/p2pB2p/8/3Nn3/1Q6/PP3PPP/R1B1K2R b KQ - 0 12|c8e6 b3e6|797|mateIn1
06t6f|2r3k1/pp1b1p1r/4pPpq/3pP3/3P2Q1/2P2R2/P1B4P/5RK1 w - - 7 25|f3g3 h6h2|788|mateIn1
07WYg|4r1k1/2q4p/p4Rp1/1pp5/8/2P5/PPQ3PP/7K w - - 1 26|h2h3 e8e1 f6f1 e1f1|776|mateIn2
09qMn|r4rk1/p2b1p2/1qp2n1p/3p2p1/3N4/3B2PP/PPP3P1/R2Q1R1K b - - 2 17|b6d4 d3h7 g8h7 d1d4|756|discoveredAttack
0B9v1|r2qk2r/2p1n1pp/p1pbb3/8/3Q4/8/PPP2PPP/RNB1R1K1 w kq - 0 12|e1e6 d6h2 g1h2 d8d4|722|discoveredAttack
0C587|3rr1k1/Rpp2ppp/8/3qp3/1B6/2P4b/5QP1/5R1K b - - 3 23|e8e6 f2f7 g8h8 f7f8 d8f8 f1f8|768|backRankMate mateIn3 sacrifice
0E7WM|1k2r3/2p1r1p1/p2b3p/1p2n1p1/1P6/1BP1B2P/P4PP1/3RR1K1 w - - 2 29|e3d4 e5f3 g2f3 e7e1 d1e1 e8e1|795|discoveredAttack
0FyKe|r1bq4/p2n2k1/1ppNprpp/8/3P4/P3P3/1PB2QPP/R4RK1 w - - 0 24|f2h4 f6f1 a1f1 d8h4|755|discoveredAttack
0G3HH|r2Q2k1/2p2rpp/p3p3/1p2P3/1Bb1p3/4P2P/PP3qP1/3RR2K b - - 2 21|a8d8 d1d8 f7f8 d8f8 f2f8 b4f8|799|fork
0GvbG|3Bk2r/p5pp/1p2p3/n1p1N3/4P3/2P5/P4PPP/2K4R b - - 0 19|e8d8 e5f7 d8e7 f7h8|794|fork
0NTOl|4r1k1/4rq1p/p1p3pQ/1bPp4/1P3p2/2P4P/3R1PPB/R5K1 w - - 0 31|h6f4 e7e1 a1e1 e8e1|751|backRankMate mateIn2
0TwIx|2r3k1/6pp/p3R3/8/2pB1P2/6P1/P2n3P/6K1 w - - 1 30|e6e7 d2f3 g1f1 f3d4|756|fork
0YuLu|8/8/1q2kp2/3p3P/6Q1/6P1/r4PK1/8 b - - 2 47|f6f5 g4g6 e6e7 g6b6|739|skewer
0ZoP2|rn4k1/pQ5p/6p1/4q3/1P6/3p4/P4PPP/R5K1 w - - 0 20|b7a8 e5a1|761|backRankMate hangingPiece mateIn1
0axPc|rnbqr1k1/ppppbppp/8/6N1/4Q3/8/PPP2PPP/RNB1R1K1 b - - 4 10|e7g5 e4e8 d8e8 e1e8|789|backRankMate mateIn2
0eet5|5k2/1q3r2/2r1P2p/3N2p1/2p5/1pQ4P/1P4P1/3R3K b - - 0 45|c6e6 c3h8|763|mateIn1
0gcpH|rnb1k2r/pp3ppp/1qpp1n2/2b1p1B1/4P3/2PP1N2/PP1N1PPP/R2QKB1R w KQkq - 1 7|g5f6 c5f2 e1e2 b6e3|765|mateIn2
0hJjs|r2q1rk1/pp4pp/2pnp3/7N/2P3P1/1PQ5/PR3P1P/4R1K1 b - - 1 22|g7g6 c3g7|797|mateIn1
0p6Wo|1rr3k1/p4ppp/8/8/8/1Q2R3/P1P2PPP/6K1 w - - 3 24|b3a4 b8b1 e3e1 b1e1|772|backRankMate mateIn2
0pc2w|r3r3/pp4pp/3p4/5k2/8/2P5/PP1PnPPP/R1B1R2K w - - 2 20|d2d4 e2g3 h2g3 e8e1|767|discoveredAttack
0qkk1|r2qk2r/pp2bppp/5n2/4P3/2B3b1/5Q2/PP4PP/RNB1K2R w KQkq - 1 12|f3f2 d8d1|789|mateIn1
0rOPi|6rk/1pr2Nbq/p7/2P1ppN1/3p1n2/P6P/1P1R1PP1/R5K1 b - - 0 31|c7f7 g5f7|742|hangingPiece mateIn1 smotheredMate
0ybkc|R7/8/4pk2/p1p5/8/P1KPbP2/2P5/5r2 b - - 2 42|f1f3 a8f8 f6e5 f8f3|760|skewer
0z0dc|r5kb/p1q2p1p/1p2b1pB/2p5/4N3/5P1P/PP2R1P1/4Q1K1 b - - 3 27|e6c4 e4f6 h8f6 e2e8 a8e8 e1e8|767|clearance mateIn3 sacrifice
13YPA|r4rk1/2q3p1/p3ppb1/2PpP2p/6n1/1P6/PBPN2PP/R3QRK1 w - - 0 18|e5f6 c7h2|770|mateIn1
18SQC|2kr2nr/Bp1q2pp/2nb1p2/3Npb2/8/3P1N2/PPP1BPPP/R2Q1RK1 b - - 0 11|c6a7 d5b6 c8b8 b6d7|754|fork
1Es6n|3r2k1/pp3p2/6p1/3PR3/8/1P3b2/PB4pP/6K1 b - - 0 33|d8d5 e5e8 g8h7 e8h8|767|mateIn2
1IVC7|8/8/8/2p2PR1/1pr1k3/8/3K4/8 b - - 0 69|b4b3 g5g4 e4f5 g4c4|773|skewer
1MSAV|r1b3k1/pp3r1p/2p1p1B1/3pP3/5P2/1P2P2R/PKP4R/8 b - - 0 21|h7g6 h3h8 g8g7 h2h7|774|mateIn2
1RyE7|r3k2r/1b3pp1/p2Pp3/1pb5/4qP2/P2P2Pp/1P1BN2P/2R2Q1K w kq - 0 23|d3e4 b7e4 f1f3 e4f3|714|mateIn2
1VTar|3r1rk1/1p3p2/6R1/3pp1QP/1q6/8/8/6RK b - - 0 35|f7g6 g5g6 g8h8 g6h6|761|mateIn2
1VkFy|r1bq1knr/ppp3bp/2np4/3Bpp1Q/8/P1N3PP/1PPP1P2/R1B1K1NR b KQ - 3 9|g8f6 h5f7|764|mateIn1
1VlzQ|2b2rk1/2q1bppp/3p4/8/N2p4/1Nn5/2P2PPP/R2Q1RK1 w - - 2 20|d1d4 c3e2 g1h1 e2d4|740|fork
1XwCv|1r4k1/r4ppp/2p1p3/8/1Pp5/P5Q1/1q3PPP/2R1R1K1 b - - 7 33|a7a3 g3b8|772|backRankMate hangingPiece mateIn1
1YFnv|1rb3k1/pp4pP/2pp1qQ1/6b1/2PP4/P4p2/1P3PP1/3K1B1R b - - 0 24|g8h8 g6e8 f6f8 e8f8|773|mateIn2
1bpzg|5rk1/5R1p/5Kp1/4P3/2Q2P2/8/1p3q2/8 b - - 0 38|b2b1q f7f8 g8f8 c4f7|779|attraction doubleCheck mateIn2
1dxYv|r1b1k1n1/1p3pq1/p3p3/3P4/8/2N1Q3/PP3PB1/R3K3 w Qq - 2 18|g2f3 g7g1 e1d2 g1a1|744|skewer
1iLXK|4r3/1p3p1k/2p2Bp1/p2b1B1q/2PP4/6Q1/PP3P1P/4R1K1 w - - 1 30|e1e8 h5d1 e8e1 d1e1|791|mateIn2
1l27y|2R5/3n1k1p/3b1p2/1B1p1Pp1/1P1P4/4r1NP/2P3PK/8 w - - 1 31|b5d7 d6g3 h2g1 e3e1|773|mateIn2
1mUSD|5rnk/pp5p/4p3/3pP3/P1pP1N2/2P5/1P1K4/5R2 b - - 0 36|g8h6 f4g6 h7g6 f1f8|732|discoveredAttack
1nW8s|5rk1/1R4Bp/1b6/1p3p2/1P3P2/3rnN2/P4RPP/6K1 w - - 0 34|g7f8 d3d1 f3e1 d1e1 f2f1 e1f1|750|mateIn3
1yb7P|7k/pp3p1p/4bp2/P1Q5/4PP2/5KP1/3q2BP/2Rr4 b - - 10 34|d1c1 c5f8|795|mateIn1
21I1m|2r1r1k1/1b3N1p/p4q1B/1p2np2/1n6/1B6/PP2Q1PP/R3R1K1 b - - 0 26|e5f7 e2e8 c8e8 e1e8|780|mateIn2 pin
23CEC|5rk1/p1p3pp/1p1b4/3Pn3/1P1p4/P5P1/3B1P1P/R3R1K1 w - - 1 22|e1e4 e5f3 g1g2 f3d2|788|fork
26QfN|r1b4r/ppp4p/2np2pk/8/8/2Q3P1/P2N1PKP/R7 w - - 2 20|c3h8 c8h3 g2h3 a8h8|773|discoveredAttack
29Il6|r4rk1/p3bppp/2p2n2/8/3q1Pb1/2NB4/PPPQ2PP/R4R1K b - - 1 15|f8e8 d3h7 g8h7 d2d4|745|discoveredAttack
2CAUl|2Q3k1/p4p1p/1q4b1/7N/1p1r4/4b3/P5PP/3R3K b - - 1 30|b6d8 c8d8 d4d8 d1d8|784|mateIn2 xRayAttack
2Cod3|1r3rk1/pbqn1ppp/8/2bpp3/8/P2P1NP1/1PQ1PPBP/R1B2RK1 w - - 0 14|b2b4 c5f2 g1f2 c7c2|794|discoveredAttack
2Dlp0|r2r4/3bkp1p/p2Rp3/4p3/1p6/2N2PP1/PPP4P/1K1R4 w - - 0 19|c3a4 d7a4 d6d8 a8d8 d1d8 e7d8|785|hangingPiece
2FeK5|4R3/8/5k2/3bp3/8/8/6p1/6K1 b - - 9 52|d5f3 e8f8 f6e6 f8f3|795|skewer
2I9xF|4r1k1/1b3ppp/p2p1q2/1p1Pn3/nP1Q1N2/P5P1/5PBP/R4RK1 w - - 3 24|a1c1 e5f3 g2f3 f6d4|784|discoveredAttack
2IAd3|r2r2k1/pb3ppp/1p2p3/8/3b1P2/2N5/PP2BPPP/2RR2K1 w - - 0 16|d1d2 d4f2 g1f2 d8d2|728|discoveredAttack
2MxcW|8/pp1kbR2/6p1/2P4p/6nP/P2K2P1/1P6/8 w - - 6 36|d3c4 g4e5 c4d5 e5f7|777|fork
00KMV|1r3k2/1p1q1p2/p2p1np1/2pP2bp/2P1P1n1/1PQ3P1/P3N1K1/3N1R1R b - - 11 28|f6e4 c3h8 f8e7 h8b8|896|skewer
00MWz|8/8/2B5/4pK2/3k1pPp/5n1P/8/8 b - - 3 57|f3g1 g4g5 g1e2 g5g6|860|quietMove
00Rcs|3k4/ppp2p1r/4p2P/5n2/3Pp1N1/2P2K2/P1P3P1/7R w - - 0 30|f3e4 f5g3 e4f4 g3h1|869|fork
00gNl|6k1/5R2/pp4p1/2p4p/7P/1P1r4/P3r1PK/5R2 b - - 0 38|d3d2 f7f8 g8h7 f1f7 h7h6 f8h8|820|exposedKing mateIn3
02Jv8|1r4k1/p2R2pp/1pN1p3/8/8/8/bP3PPP/6K1 b - - 0 26|b8c8 c6e7 g8f8 e7c8|833|fork
02Pxu|6k1/R7/6K1/7P/8/6p1/8/7r b - - 3 58|g3g2 a7a8|839|mateIn1
02wKw|6R1/ppp3P1/3k4/2qp4/8/1P6/PK6/8 b - - 0 44|d6e6 g8e8 e6d7 g7g8q|889|clearance promotion
052j3|1k1rr3/p4ppp/2qN4/P1B5/8/2P1Q3/P4PPP/RN4K1 w - - 5 25|d6e8 d8d1 e3e1 d1e1|810|mateIn2
05U9v|rn6/1k1R2p1/1pp5/8/5Q2/p7/q4PPP/3R2K1 b - - 0 24|b8d7 d1d7 b7a6 f4a4|812|mateIn2
05mag|b1r3k1/Q3bppp/4pn2/1p3n2/4pP2/6PB/1PP4P/2B2RK1 w - - 8 22|h3f5 e7c5 a7c5 c8c5|880|fork
07VCW|4k2r/p1p2pp1/7p/4n3/8/3b2P1/PrP4P/R2BK1NR w KQk - 0 18|c2d3 e5d3 e1f1 b2f2|878|mateIn2
08dpJ|5k2/4n1p1/p1p2pP1/N1Pp3P/1P1K4/8/1P6/8 w - - 4 54|a5c6 e7c6 d4d5 c6b4|840|hangingPiece
09BH9|8/1p4pp/3N1p2/4q2k/r7/8/P1QB1PPP/R5K1 w - - 6 29|c2a4 e5a1 d2c1 a1c1 a4d1 c1d1|861|backRankMate hangingPiece mateIn3
09vi3|1k3r2/1p2Q3/p1q4b/3p4/3P1P2/2P1N3/1P1K4/8 b - - 2 37|h6f4 e7f8 b8a7 f8f4|889|fork hangingPiece
0Bya9|6k1/pppb2p1/2np3b/4p2Q/4Pq2/2PP1P2/PP1N2P1/1K1R4 b - - 4 26|d7e6 h5e8 g8h7 e8e6|863|fork
0CL4I|6k1/1p1R1ppp/2r1p3/8/1b2N3/7P/r4PP1/1R3K2 w - - 0 30|b1b4 c6c1 d7d1 c1d1|823|mateIn2
0Ch44|3rr3/p5pk/1ppBR2p/2P2p2/1P1P4/1Q6/3q1PPP/1R4K1 w - - 1 26|b1e1 d2e1 e6e1 e8e1|831|backRankMate mateIn2 xRayAttack
0Cjop|r1bqkb1r/pp1pn1pp/3Q1n2/4N3/2B1p3/8/PPP2PPP/RNB1K2R b KQkq - 2 8|e7g6 c4f7|894|mateIn1
0DHuH|1n3rk1/5rpp/2p1p3/8/4QP2/PPq2N2/2P3PP/3R1K1R w - - 1 22|f3g5 f7f4 e4f4 f8f4|847|fork
0EYiI|r2n2k1/p3q2p/4bpp1/1p2p3/Q7/PNP1P1BP/5PP1/R5K1 w - - 0 27|a4b4 e7b4 a3b4 e6b3|859|capturingDefender
0FVXK|r4k1r/ppq2p2/3pbQ2/2p1n3/4P3/3P4/PPP1B1PP/R4RK1 b - - 0 18|c7e7 f6h8|823|hangingPiece mateIn1
0HkvO|2Rr2k1/pp1Prppp/8/1P6/P4b2/6NP/6K1/3R4 b - - 2 34|e7d7 c8d8 d7d8 d1d8|848|backRankMate mateIn2 xRayAttack
0HsgB|1r4k1/Q1p2ppp/p3rn2/8/1q1P4/4P3/P2N1PPP/2R1K2R w K - 5 20|c1b1 b4b1 d2b1 b8b1 e1e2 b1h1|871|skewer
0Iz1U|3r2rk/p4Q2/1p3p1p/2p2Bq1/4P3/2P1b1PR/P6P/5K2 b - - 3 32|e3c1 f7h7|856|mateIn1
0KJCl|6k1/p3pr1p/bp1pN1p1/3P2Q1/1q3PP1/8/P1R5/2K5 b - - 13 33|a6d3 c2c8 f7f8 c8f8|839|mateIn2
0Llps|8/8/5k2/1R3pp1/8/4PKP1/7r/8 w - - 2 37|b5c5 g5g4 f3f4 h2f2|896|mateIn2
0M0fW|2k5/pp1r1rp1/2Q5/2P1P1qp/1R3p2/P1P5/5P2/1R3K2 b - - 0 30|b7c6 b4b8 c8c7 b1b7|820|mateIn2
0MQUt|rnb2knr/8/p2qppBp/3p2p1/Q2P4/5N2/PP3PPP/RN2K2R b KQ - 1 14|g8e7 a4e8 f8g7 e8f7|875|mateIn2
0MYww|3r2k1/3r2pp/p3p3/5p2/N1p2P2/P3P1P1/1PR1K2P/8 b - - 1 30|d8c8 a4b6 d7c7 b6c8|857|fork
0Mia5|8/5p1k/5N1p/6p1/8/3q1BP1/5PKP/8 b - - 2 37|h7g6 f3e4 d3e4 f6e4|876|fork
0O1rq|4r2k/2p3pp/1pP5/5p2/R2P1P2/2q5/7P/5Q1K b - - 5 36|e8e1 a4a8 e1e8 a8e8|873|backRankMate mateIn2
0Pmg1|r1b2b1r/pp3kp1/4pn1p/8/3n4/6Q1/PPP2PPP/RNB2RK1 w - - 4 12|b1a3 d4e2 g1h1 e2g3|806|fork
0Q033|Q2R4/2p1rpk1/2p2n2/2q5/2P1p1Bp/P3P3/1P3PP1/6K1 b - - 0 33|f6g4 d8g8 g7f6 g8g4|892|skewer
0QLLL|5R2/8/8/8/6rk/5K2/8/8 b - - 24 73|g4g1 f8h8 h4g5 h8g8 g5f6 g8g1|893|skewer
0R5ep|2R5/6pk/p4p2/4pPP1/2P4P/r4b2/5K2/8 b - - 0 43|e5e4 g5g6 h7h6 c8h8|861|mateIn2
0SCs6|8/pp1k1ppp/1npN4/8/1QP5/1P6/4qPPP/3R2K1 w - - 9 29|d6f5 e2d1 b4e1 d1e1|889|hangingPiece mateIn2
0SaS9|r4Bk1/p4p1p/1p2p1p1/3bP3/q2b2Q1/8/PP3PPP/R3R1K1 w - - 0 19|f8a3 d4f2 g1f2 a4g4|893|discoveredAttack
0Stic|r3k1n1/pbpp4/1pqb2N1/4p2p/8/1Q2nP2/PP5P/RN3RK1 b q - 1 20|e3f1 b3g8 d6f8 g8f8|863|hangingPiece mateIn2
0Svhq|k4r1r/1pn5/p1p5/2Pp1q2/PP1PpP2/1QB3pP/1R4P1/1K3R2 w - - 1 36|c3d2 e4e3 b1a1 e3d2|896|discoveredAttack
0SwNB|8/3b1pk1/2p5/3nP1pp/1P3p2/7P/2B2KP1/B7 b - - 0 37|d5b4 e5e6 g7f8 e6d7|837|discoveredAttack
0T4nK|8/8/1p1p1pk1/1P1P2Pp/5K1P/5P2/8/8 b - - 0 40|f6g5 h4g5 h5h4 f4g4 h4h3 g4h3|887|zugzwang
0V4IF|8/pp6/4nk2/7R/7P/8/r2K1P2/6R1 w - - 5 46|d2e1 a2a1 e1e2 a1g1|802|skewer
0VEYH|3r4/p2rk3/1p2p2p/5p2/2PPKP1P/1P6/3R4/3R4 w - - 0 34|e4e5 d7d5 c4d5 d8d5|896|mateIn2 sacrifice
0VKAE|7r/1bb2pk1/2p2qpp/2P1p3/3pPn2/1B1P3P/3B1PPN/2Q2RK1 w - - 8 30|h2g4 f4e2 g1h1 e2c1|867|fork
0W89L|1rb3k1/2q1bp1p/3n2pQ/1p1Pp3/2p1N3/1P4N1/2B2PPP/4R1K1 b - - 3 27|e7f8 e4f6 g8h8 h6f8|817|deflection mateIn2
0WCKY|8/p7/4k3/1pRp1bp1/3P4/1P3P2/Pn2KP2/8 w - - 3 33|c5b5 f5d3 e2d2 d3b5|874|fork
0WS2q|4r1k1/7p/p2p1bp1/1p1P1bN1/1Pp2P1Q/P3q1PP/6BK/2R5 b - - 2 40|e3c1 h4h7 g8f8 h7f7|881|mateIn2
0WZdh|r3k2r/pR2ppb1/3p1Bpp/8/4P3/2q5/P3QPP1/5RK1 b kq - 0 20|c3f6 e2b5 e8f8 b7b8 a8b8 b5b8|872|backRankMate mateIn3
0WoTU|r4r1k/1b6/1b2pqBQ/1p1p4/1p6/P7/2P2PPP/R3R1K1 b - - 1 31|h8g8 h6h7|867|mateIn1
0YxTN|5r2/p2k4/4p1Bp/1pR1P3/3n4/1P6/P5PP/6K1 w - - 1 30|g6e4 d4e2 g1h1 f8f1|838|backRankMate mateIn2
0Zegs|5rk1/1pp2p2/p6Q/4N3/2P5/1Pq4P/P4PP1/R5K1 w - - 1 26|a1e1 c3e1 g1h2 e1e5|896|fork hangingPiece
0adqc|8/1p6/p1p1k3/5p2/P1PPpB1p/bP2K1PP/8/8 w - - 1 38|g3g4 a3c1 e3e2 c1f4|862|deflection skewer
0cH1W|2k5/ppp5/8/2P5/3P2q1/B1P1pp2/P3R1PP/R4K2 w - - 0 26|g2f3 g4f3 f1g1 f3e2|869|deflection
0cuBB|6k1/1p4p1/p3p2p/3p4/1P4q1/P2PQNn1/B7/4K3 w - - 7 35|e1d2 g3f1 d2e2 f1e3|846|fork
0dLDG|8/p7/4k3/8/3N4/1P2p3/P4n1r/4K1R1 b - - 0 47|e6e5 d4f3 e5e4 f3h2|876|fork
0dWyR|r3r1k1/p3bp1p/2p2npP/2qpQ2R/5B2/4PP2/5P2/3RK3 b - - 1 19|g6h5 e5g5 g8f8 g5g7|836|mateIn2
0eEGb|rn2r3/p6p/2p1pkpP/1p4p1/3P1q2/4R3/PPPQ1P2/2K3R1 b - - 4 21|g5g4 e3e6 e8e6 d2f4|805|discoveredAttack
0eP9W|r1b1rk2/1p2bppB/1q2p3/p2pn1B1/7P/P3P3/1PQN1P2/R3K1R1 b Q - 3 18|g7g6 g5h6|883|mateIn1
0gMcY|r1b1r1k1/ppp2ppp/2n5/3Q4/5P2/8/PPPRB2q/2K1R3 b - - 0 15|e8d8 d5d8 c6d8 d2d8|821|backRankMate mateIn2
0nMm3|3r2nr/1pp2ppp/k2b4/3P4/8/3RB2Q/PqP2PPP/RN4K1 w - - 0 17|e3d4 b2c1 d3d1 c1d1|899|mateIn2
0p3b3|5rk1/p4ppp/5qb1/2p5/2npP1P1/5PN1/PP1Q2KP/R4R2 w - - 6 23|d2c2 c4e3 g2g1 e3c2|865|fork
0pGnW|5rk1/1Q3pp1/4p2p/p3P3/2q5/5R2/P5PP/5R1K w - - 0 29|f3f7 c4f1 f7f1 f8f1|894|backRankMate mateIn2 xRayAttack
0rt6a|r3k2r/ppp1nppp/8/2q1n3/6b1/1P3N2/P1PNBPPP/R2Q1RK1 b kq - 1 13|e8c8 f3e5 c5e5 e2g4|886|capturingDefender discoveredAttack
0s4q6|4r1k1/2q2p1p/p5p1/1p1R3r/4p3/1B3QP1/PPP2P2/1R3K2 w - - 0 27|f3e3 h5h1 f1g2 h1b1|882|skewer
0smQE|r4rk1/ppp2ppp/5b2/8/2q5/1N1p1NQ1/PP1P1PPP/R1BK3R w - - 4 17|h1e1 c4c2|890|mateIn1
0uix8|6n1/1p5k/p1p4b/4p3/QPPpP3/P2P1B2/1B2P3/4K1r1 w - - 2 43|e1f2 h6e3|853|mateIn1
0uvhe|8/5k2/5p2/3q3N/1Qpn4/8/1P3PP1/6K1 w - - 1 43|b4b6 d4e2 g1f1 d5d1|861|mateIn2
0vHMM|8/R4Rp1/P1K4k/8/r4P2/2r5/8/8 w - - 9 60|c6b7 a4b4 b7a8 c3c8|874|mateIn2
0wyak|7R/1p6/p1p3kR/P2p2p1/1P1P2r1/1r2P3/3K4/8 b - - 1 44|g6f5 h8f8 f5e4 h6e6|895|mateIn2
0xpNb|r1bq1rk1/p2n2bp/3p2p1/2pPpp2/PpP1Pn2/1P4N1/1B1N1PPP/1R1QKB1R w K - 4 14|g3e2 f4d3|887|mateIn1 smotheredMate
0yg5v|2kr3r/ppp3p1/2n5/4pp2/7P/2NP3R/PP1KQ3/8 w - - 2 25|d2c2 c6d4 c2d1 d4e2|858|fork
0zDgI|8/R5k1/6p1/2p5/2P2KP1/P1r5/2b2P2/8 b - - 2 40|g7h6 g4g5 h6h5 a7h7|812|mateIn2
0zwYV|r3bbkR/1p3rp1/pq2p1Q1/3pPp2/1PnN1P2/P1P2R2/1B4PP/6K1 b - - 11 24|g8h8 f3h3 h8g8 g6h7|872|mateIn2
101e5|r3k2r/pp3ppp/2n2b2/qB2pP2/3pN3/8/PPPQ1PPP/R3K2R b KQkq - 3 13|a5b5 e4d6 e8e7 d6b5|866|fork
107bq|r4rk1/pp3pp1/2pp1n1p/4p3/2PnP3/2NP1BPq/PP3P1P/R2QK2R w KQ - 0 15|c3e2 d4f3|895|hangingPiece mateIn1
109kF|r1bq1rk1/pp3ppp/2pb1n2/8/8/1P1QPN2/P3NPPP/1RB2RK1 w - - 1 14|c1b2 d6h2 f3h2 d8d3|818|discoveredAttack
11GLn|6k1/8/6PP/3p4/p3p3/5r2/1p2K3/7R b - - 2 58|f3f6 h6h7 g8h8 g6g7 h8g7 h7h8q|842|attraction exposedKing promotion
11VJQ|8/r6p/3pk3/2p1p1p1/p5P1/2P3K1/1P6/7R b - - 3 49|d6d5 h1h6 e6d7 h6h7 d7c6 h7a7|866|interference skewer
120Cl|1r3rk1/4bp1p/p1q1pP2/1p1b4/1PpB1P2/P1P5/4Q1PP/3R1RK1 b - - 0 23|e7d6 e2g4 g8h8 g4g7|864|mateIn2
125Zx|r2qr1k1/p4ppp/2Q5/8/6n1/2N5/PP3PPK/R1BR4 w - - 0 18|h2g1 d8d1 c3d1 e8e1|840|mateIn2 sacrifice
00CtS|Q5k1/5q2/p2p4/b1p1pr2/P7/6P1/4KP1R/8 b - - 3 38|g8g7 a8h8 g7g6 h8h6|993|mateIn2
00Pw1|5r1k/2p3Rp/3p4/p2Pn3/1p2B3/1P6/PKP2r1P/6R1 b - - 1 28|f2e2 g7h7|998|mateIn1
00cud|8/5p2/6p1/1p1N1k2/1PbK4/2P3P1/8/8 b - - 0 48|c4f1 d5e3 f5e6 e3f1|989|fork
00fZM|5rk1/1q3r1p/3p2RQ/3p4/3B4/2P2P2/P5PP/6K1 b - - 0 30|h7g6 h6h8|984|mateIn1
00pmn|8/P6p/6p1/1k6/3pq3/1PP5/6PP/3Q2K1 w - - 0 35|d1d4 e4e1|904|mateIn1
01FCo|1k2r2r/1Pp2pb1/1n1p3p/3Pq1p1/1Q1NP3/2P2P2/P4R1P/R3K3 b Q - 0 22|g7f6 d4c6 b8b7 c6e5|967|fork
01IFr|6Rk/pp6/1bpN3p/4P1p1/7q/3Q3P/PP4P1/7K b - - 0 28|h8g8 d3g6 g8h8 d6f7|999|mateIn2
01Ie5|8/3R3p/6pk/5p2/5PP1/1r5P/r2B1K2/8 b - - 0 46|b3b2 g4g5 h6h5 d7h7|914|deflection mateIn2
01S2P|r4rk1/5qpp/p1p1p3/3pB3/6Q1/8/PPP2PPP/R3R1K1 w - - 4 18|e1e3 f7f2 g1h1 f2f1 a1f1 f8f1|945|backRankMate fork mateIn3 sacrifice
01lB9|1qkr3r/pp1b2p1/5p2/3Pn2p/2Pp1B2/P2B2P1/1Q3P1P/1R3RK1 w - - 2 21|b2d4 e5f3 g1g2 f3d4 f4b8 c8b8|944|fork
01vlR|1r2k1nr/N3pp1p/6p1/8/8/8/PbP2PPP/R1B1K2R w KQk - 0 14|a1b1 b2c3 e1e2 b8b1|964|discoveredAttack
01wS5|b5rk/6p1/qNpQR2p/5p2/3P4/5P2/1P4PP/6K1 b - - 1 32|a6b6 e6h6 g7h6 d6h6|946|mateIn2 sacrifice
026wE|1rbr2k1/ppN2ppp/3p4/4n2q/8/1B4Q1/PPP2PPP/3RR1K1 w - - 3 19|e1e5 h5d1 e5e1 d1e1|929|hangingPiece mateIn2
02EhR|3rk2r/pp3pp1/4p3/4P2p/q2nQ2P/P3B3/5PP1/R4RK1 w k - 0 20|e4b7 d4e2 g1h1 a4h4|943|discoveredAttack mateIn2
02g8I|5rk1/3n2pp/1qp1n3/pp2p1Q1/4P3/N1PP2RP/P1B3P1/7K w - - 3 25|g5e7 f8f1 h1h2 b6g1|961|mateIn2
02utb|8/3b2r1/k6p/p4p2/4pr2/P5R1/1R3P1N/7K b - - 3 39|g7g3 f2g3 f4f3 h2f3|973|trappedPiece
02yoc|4k3/7R/1pp3r1/8/P3r2p/1B3K2/1PP5/8 b - - 2 50|e4b4 b3f7 e8e7 f7g6|982|discoveredAttack fork
031PB|3r2bk/R6p/6p1/6b1/P7/7P/5PP1/2R3K1 w - - 1 40|c1c7 d8d1 g1h2 g5f4 g2g3 f4c7|953|fork
0399s|r1bq1b1r/ppp1nQpp/2nkpp2/3p1P2/3P4/2NBP3/PPP3PP/R1B1K1NR b KQ - 2 8|e7f5 c3b5|951|mateIn1
03Vfo|r2r2k1/pp2bppp/2N1p3/3q4/3P4/P3B2P/1P2bPP1/R2Q1RK1 b - - 0 15|e2d1 c6e7 g8h8 e7d5|919|fork hangingPiece
03X8P|6k1/p4p2/P3p2Q/1p4P1/6q1/1KP5/1P6/8 w - - 0 46|h6f6 g4a4|947|mateIn1
03XGG|1b3r1k/p5p1/4Q2p/3p2p1/5q2/5P2/P6P/4RR1K w - - 1 27|e6d5 f4h2|900|mateIn1
03pN4|r2qr1k1/pp3ppp/8/3p4/6n1/2PQP1PN/PP5P/RN2K2R w KQ - 1 18|h3f4 e8e3 d3e3 g4e3|937|fork
048dz|r1b1kb1r/p1qnpppp/2p5/4p1N1/1p1P1Q2/1BN5/PPP2PPP/R3K2R b KQkq - 0 11|e5f4 b3f7 e8d8 g5e6|932|mateIn2
049Js|1r5k/5pb1/nrbRp1pp/1Np1P3/p1P1NB1P/P7/1P3PP1/2K1R3 w - - 6 29|e1d1 c6e4 d6b6 b8b6|980|hangingPiece
04Hrx|3r4/5p1p/8/7R/5p2/5k2/PbP4P/3K2R1 w - - 2 28|d1e1 b2c3 e1f1 d8d1|942|mateIn2
04PCA|8/2R4p/6pk/5p2/1rBP1KPP/4PP2/8/2r5 b - - 0 41|b4c4 g4g5 h6h5 c7h7|973|deflection mateIn2
04e2n|5k1r/r4pp1/1qRbp3/p7/Q2P1P2/P2B2P1/3B3P/6K1 b - - 0 26|b6b2 c6c8 f8e7 c8h8|952|skewer
04tyZ|5k2/p7/1p1Q4/1P1p2p1/P2b2q1/2p4p/2B2P1P/5K2 b - - 3 49|f8e8 c2g6|935|mateIn1
052qY|7k/p1p3p1/1p5p/2q5/5R2/1P1Q3P/P1P3P1/4r2K w - - 0 29|h1h2 c5g1 h2g3 e1e3 d3e3 g1e3|934|fork
066HE|r3k2r/1p3pp1/p3p1p1/4R3/2Pp2n1/1P1P1B1q/P4P2/RN1Q2K1 w kq - 2 21|e5g5 h3h2 g1f1 h2f2|970|mateIn2
069H6|3r2k1/3P1pp1/1r5p/8/8/8/6PP/2RR3K b - - 0 34|b6b7 c1c8 b7d7 c8d8 d7d8 d1d8|990|xRayAttack
06O7t|r1b1k1nr/pppp2pp/2n5/8/8/2bQ4/PqP1PPPP/RN2KBNR w KQkq - 0 8|d3c3 b2c1|974|mateIn1
06fev|7k/ppp3p1/5pQp/8/8/1P6/PB1q1PPP/4rRK1 w - - 4 27|b2f6 e1f1 g1f1 d2d1|931|attraction mateIn2
06uYP|5rk1/6p1/nq2pb1p/3p4/1P1P4/P5P1/4PnBP/1N1QR1K1 w - - 0 23|g1f2 f6d4|912|doubleCheck mateIn1
06uwS|8/8/5p1p/5k2/4p1bP/6K1/2N2P2/8 b - - 2 52|g4d1 c2e3 f5e6 e3d1|954|fork
073Wk|r5r1/pp5k/n2p1q1p/2pP1R2/2P5/P1NBp1bP/1P4P1/R5KQ b - - 0 28|f6d4 f5f7 h7h8 f7h7|918|doubleCheck mateIn2
073l1|6k1/5ppp/2b1p2q/4P3/1P1P4/4r3/B4RPP/2Q3K1 w - - 3 26|c1c6 e3e1 f2f1 h6e3 g1h1 e1f1|971|backRankMate clearance deflection mateIn3
07EIF|rnb1qrnk/ppp2pbp/3pp1p1/1N4B1/2PP4/4PN2/PPQ1BPPP/R4RK1 b - - 8 10|a7a6 b5c7 e8c6 c7a8|960|fork
07OHG|5Q2/p5pk/1p2p2p/1R6/2RPp3/2P1q3/5nPP/5B1K w - - 7 32|h1g1 f2h3 g1h1 e3g1|950|doubleCheck mateIn2
07ZWX|6k1/pp4p1/2p5/5r2/4n2Q/8/PPq2PPP/4R1K1 w - - 0 24|h4e4 c2f2 g1h1 f2f1 e1f1 f5f1|965|backRankMate mateIn3 sacrifice
07i5h|1k1r4/2p2ppp/BpP3q1/8/1n1P4/8/PP3PPP/2Q1R1K1 w - - 3 23|a6b7 b4d3 c1c3 d3e1|979|fork
07nGX|5bk1/3N1p2/4p3/r3P1pp/2R5/6P1/5P1P/6K1 b - - 2 36|a5d5 d7f6 g8g7 f6d5|977|fork
07uNx|3Q4/5pkp/4P1p1/8/7P/6P1/rr3n2/5RK1 w - - 0 34|e6f7 f2h3 g1h1 b2h2|904|mateIn2
07xF8|8/7p/1p4p1/p1nkp3/8/P3K2P/2PB2P1/8 b - - 1 44|c5e4 c2c4 d5c4 e3e4|974|deflection
086ae|r2q3r/p3kppp/3bb3/1B6/8/4N3/PP1Q1PPP/R4RK1 w - - 2 19|f1e1 d6h2 g1h2 d8d2|912|discoveredAttack
088Ur|3b4/p4pk1/1p1N2p1/1P5p/8/7P/P4PP1/6K1 b - - 0 32|d8c7 d6e8 g7h6 e8c7|901|fork
08IXi|1Q6/2K3pp/k3p3/5p2/8/5P2/3p2PP/8 b - - 0 43|d2d1q b8b6|983|mateIn1
08cZX|6k1/pp2p2p/3p2p1/8/1P2P3/P2P2qP/5rP1/2R2QK1 b - - 6 30|f2a2 c1c8 g8g7 f1f8|924|mateIn2
08yAx|r6r/pp2pp1k/3p2pP/q1pP1P2/3n4/3P4/PPP2Q2/2K3RR b - - 0 23|a5a2 f5g6 f7g6 f2f7|983|mateIn2
093e9|r6k/7p/2p1q1pQ/1p2p3/1P1pP1P1/3P4/p1P5/K4R2 b - - 0 39|e6g4 f1f8 a8f8 h6f8|953|mateIn2
09Evj|r1b1qrk1/3p1p1p/pbp1pP2/8/7N/8/PPP2PPP/R2Q1RK1 b - - 0 17|e8d8 d1g4 g8h8 g4g7|941|mateIn2
09Lnv|r4k2/ppq2pp1/2p1p1pr/8/3P1n2/5QN1/PPP2PPP/R4RK1 w - - 4 15|g3e4 f4e2 g1h1 c7h2|944|discoveredAttack mateIn2
09gjM|8/8/1p2k3/pP3ppp/P2KP3/6PP/8/8 b - - 0 48|f5e4 d4e4 e6d6 e4f5|980|zugzwang
09uk2|1N6/4k1p1/P2Npp1p/r3P3/8/6Pn/4K3/8 b - - 4 46|f6e5 b8c6 e7d6 c6a5|989|fork
0A2V0|6k1/5ppp/r4n2/2b5/5P2/2P1p1P1/PP2Q2P/6K1 w - - 0 33|e2a6 e3e2 g1g2 e2e1q|916|discoveredAttack promotion
0A4hH|2r5/p3kp1R/1p2n1pP/4p3/8/2PB1P2/PPP1KP2/8 w - - 1 27|d3g6 e6f4 e2d2 f4g6|970|fork
0A7YZ|r2qr3/1pp2kpp/1p3n2/3pn3/8/2PB4/PP3PPP/RN1QR1K1 w - - 2 16|b1d2 e5d3 e1e8 d8e8|978|hangingPiece
0ABX8|3r2k1/p3bppp/1p1Pp3/1Q6/1P3P2/8/2q3PP/3RR1K1 b - - 0 24|d8d6 b5e8 e7f8 d1d6|959|fork pin
0AFRX|3rrq1k/2p3pB/pbn2p1p/1p1bP3/1P1p2PN/P2Q2NP/2P4K/R4R2 b - - 7 26|d5c4 h4g6 h8h7 g6f8|964|doubleCheck fork
0AIaM|2kr3r/1p2bppp/p1n5/2pN4/2b1PB2/2N2P2/1PP3PP/2KR3R b - - 3 16|h8e8 d5b6|991|mateIn1
0AJ1B|6k1/pp3pp1/3p3P/2p4P/2Pb1P2/qP6/P1QR3N/1K2r3 w - - 0 33|d2d1 e1d1 c2d1 a3b2|943|mateIn2
0AJj3|2r3k1/1Rp3pp/5p2/1Q6/2nP4/2P1qPB1/6PP/6K1 w - - 1 28|g3f2 e3c1 f2e1 c1e1|952|mateIn2
0AK1I|6k1/1pQbq1p1/3b1p1p/1r1P4/R2BP3/6P1/5P1P/1R4K1 w - - 1 29|c7c2 b5b1 c2b1 d7a4|999|discoveredAttack
0Aox8|4Rbk1/pp1n2pq/2p5/8/2P3Q1/1P6/P4P2/6K1 b - - 0 29|d7f6 g4e6 g8h8 e8f8|986|deflection
0Awx6|1r4k1/5pqp/p1pbb1p1/2pp4/5P2/P1NP2Q1/1PP3PP/4RRK1 w - - 1 19|c3a4 g7d4 g1h1 d4a4|965|fork
0BJAl|8/1p1q4/k2P4/2Qp1b2/8/8/1P4P1/K4R2 w - - 1 40|c5c7 d7a4|952|mateIn1
0BL0C|2r4r/pp3kp1/4p2p/q2pPn2/3N4/2PQ4/PP3P1P/R3K1R1 b Q - 0 20|f5d4 d3g6 f7e7 g6g7 e7d8 g7h8|952|deflection interference
0BXOg|3r2k1/Bpp2ppp/3b4/3N4/2P5/P4qPP/1P2rP2/1K1Q3R b - - 4 23|d6e5 d5e7 g8f8 d1d8|953|discoveredAttack mateIn2
0BmwD|r2q2k1/5ppp/1p2p3/2P5/3p4/1P2PP2/P3QP1P/2R3K1 w - - 0 27|e3d4 d8g5 g1f1 g5c1|978|fork
0BprF|8/1p5p/p3N1pk/3K4/Pr6/4r3/8/6R1 b - - 3 40|b4a4 g1h1 e3h3 h1h3 a4h4 h3h4|912|mateIn3
0BqNv|4Rbk1/p7/3r1PK1/1ppB4/8/8/P1P5/8 b - - 2 44|d6d5 f6f7 g8h8 e8f8|911|deflection mateIn2
0CPLm|3rR1k1/p4p1p/2p3p1/8/5b2/1B5q/PPP4P/4Q1K1 b - - 7 31|d8e8 e1e8 g8g7 e8f7 g7h6 f7f4|933|fork
0Ckr9|r7/pp6/5k2/2q1pn2/2P5/2N2P2/PPP3PP/R2QR1K1 w - - 1 27|g1h1 f5g3 h2g3 a8h8|976|mateIn2 sacrifice
0CshS|2rr2k1/p4pp1/4pq2/6p1/1P1N2P1/P2Q2P1/5PK1/R6R b - - 0 26|d8d4 d3h7 g8f8 h7h8 f8e7 h8c8|983|skewer
0CuNM|4r1k1/1p3Qpp/1p1p4/2p5/3Pr3/q1P1P3/P5PP/4RRK1 b - - 0 21|g8h8 f7f8 e8f8 f1f8|982|backRankMate mateIn2 sacrifice
0D1rh|8/8/6q1/8/8/3KNQ2/6pk/8 w - - 4 67|d3e2 g2g1n e2f2 g1f3|954|fork promotion
0DAn2|2r2r1k/5p2/4pqp1/3p2N1/1n3P2/P7/6PP/R3QR1K b - - 4 25|b4c2 e1h4 h8g7 h4h7|963|mateIn2
0DB0b|r1b2rk1/pp1p1p1p/4pP2/4qRp1/1PB1P1Q1/P7/6PP/R6K b - - 1 20|e6f5 g4g5 g8h8 g5g7|943|mateIn2
0DIfp|6k1/pp3p1p/3p1Qp1/3P4/6rP/1P1b4/P1q1rP1K/2R2R2 b - - 1 29|c2d2 c1c8 e2e8 c8e8|907|mateIn2
001wr|r4rk1/p3ppbp/Pp1q1np1/3PpbB1/2B5/2N5/1PPQ1PPP/3RR1K1 w - - 4 18|f2f3 d6c5 g1h1 c5c4|1033|fork
003jb|r3kb1r/p4ppp/b1p1p3/3q4/3Q4/4BN2/PPP2PPP/R3K2R b KQkq - 0 11|c6c5 d4a4 a6b5 a4b5|1067|fork
00LNB|kr6/1pR4p/p4R2/n2r4/P3p3/4B3/6PP/6K1 b - - 0 38|d5d3 f6a6 b7a6 c7a7|1051|mateIn2 sacrifice
00Tya|r4rk1/6pp/1p1Bp3/p7/P1PP4/4nqP1/2QR3P/4R1K1 w - - 1 25|c2a2 f3f1 e1f1 f8f1|1095|mateIn2 sacrifice
00eB8|4rb2/2p1q2k/p1Pp2p1/1p1Q3p/7P/2P2R2/PP4P1/1K6 b - - 1 34|f8h6 f3f7 h6g7 f7e7|1044|fork
00hbV|8/pk1r1bR1/1p6/8/2P2N2/1P6/1K6/8 b - - 21 60|f7e6 f4e6 d7g7 e6g7|1043|hangingPiece
00nZE|r1b1r1k1/pp1p1p1Q/2n2Bp1/2p1qp2/2B1P3/3P1R2/PPP3PP/R5K1 b - - 0 16|g8h7 f3h3 h7g8 h3h8|1032|mateIn2
00xsd|r1bqkb1r/1p1npp1p/p2p1np1/6B1/3N4/3BP3/PPP2PPP/RN1QK2R w KQkq - 0 8|c2c4 d8a5 b1c3 a5g5|1080|fork
014gw|r2qkb1r/1p2pppp/p2p1n2/2p1N2b/P1B1P3/3P3P/1PPN1PP1/R1BQ1RK1 b kq - 0 9|h5d1 c4f7|1090|mateIn1
01IFU|r1b2rk1/pp3pp1/3b3p/3Bn3/P2N1q2/2P4P/1P3PP1/RN1Q1RK1 w - - 1 17|d4e2 e5f3 g2f3 f4h2|1030|mateIn2 sacrifice
01XCL|4r2k/4P1p1/1p1p1n1p/p3pQ2/P3B3/7P/1P3PPK/2r5 b - - 1 29|f6e4 f5f8 e8f8 e7f8q|1000|promotion
01akv|7r/p1Q2k1p/1p4p1/2pq1r2/3p4/2PP4/PP3P1P/4RRK1 b - - 4 24|f7f6 c7e7|1006|mateIn1
01oGn|N1b4r/pp2kppp/4p3/8/3P4/2q1P3/2pN1PPP/R1Q1KB1R w KQ - 6 19|c1a3 c3a3 a1a3 c2c1q|1051|promotion
01pl8|3r4/pR1N2p1/2p2p1k/4p2p/2B1Pn1N/1P6/P1P2PPP/3R2K1 w - - 4 31|d7f6 d8d1 c4f1 f4e2 g1h1 d1f1|1069|backRankMate deflection hangingPiece mateIn3 pin
01z9G|2kr1b1r/pp1n1pp1/1qp1pnp1/8/2BP1BP1/2N2Q1P/PPP2P2/2K1R2R b - - 1 15|b6d4 f3c6 b7c6 c4a6|1065|mateIn2 sacrifice
02AKn|7k/p4Qqp/3b2p1/3B4/8/5R2/PP3PPK/2r5 w - - 2 42|g2g3 g7h6 h2g2 h6h1|1046|mateIn2
02HLs|8/5Bk1/8/3bq3/2p5/2P2Rp1/1P4P1/5R1K w - - 1 43|f7d5 e5h5 h1g1 h5h2|1078|fork mateIn2
02QKd|2r3k1/1p1p1ppp/1P2p3/8/6n1/7q/1PPPPP1P/R1BQ1nK1 b - - 0 18|c8c5 a1a8 c5c8 a8c8|1022|backRankMate mateIn2
02U15|3rkbnr/pp1b1ppp/2n5/2pBP3/4NP2/5N2/PP4PP/R1B1K2R b KQk - 6 12|g8e7 e4d6|1025|mateIn1 smotheredMate
02UFP|r1b3k1/pp3rpp/8/2ppp1B1/3n3P/P1qB2Q1/2P2PP1/1R1K3R b - - 1 18|c5c4 d3h7 g8h7 g3c3|1097|discoveredAttack
02bRz|4r1k1/3pqpp1/5r2/Q7/8/4BN2/PP3nPP/3R1K1R w - - 0 23|e3f2 e7e2 f1g1 e2d1|1002|fork
02k1g|6k1/2R4p/6p1/5p2/4nP2/4NK2/r5PP/8 w - - 3 40|g2g4 a2f2|1011|mateIn1
02lbA|r5k1/pp1q1ppp/2n2b2/3N4/8/8/PPP2PPP/R2QN1K1 b - - 0 15|f6b2 d5f6 g7f6 d1d7|1097|discoveredAttack
030ui|2kr1b1r/pp1q1ppp/2pB1n2/3p4/6P1/2NB3P/PPPQ1P2/2KRR3 b - - 0 15|f8d6 d3f5 d7f5 g4f5|1091|pin
031G5|r1bqk1r1/ppp2p2/1bnp1n1p/4p1pQ/2B1P2N/2PPB2P/PP3PP1/RN3RK1 b q - 1 10|b6e3 h5f7|1012|mateIn1
038La|5k1r/1p3ppp/1p4b1/nB1P2B1/1P4P1/P4P2/3r3P/1K1R3R w - - 5 26|b5d3 g6d3 b1a1 a5b3|1051|mateIn2
039vE|rn2k3/pp3p2/2pp4/4p1r1/2P1P1b1/2NP2Pq/PP1Q1P1N/R4R1K w q - 0 20|d2g5 g4f3 h1g1 h3g2|1007|mateIn2 pin
03NHo|8/6p1/5p1p/4n3/6kP/1R4P1/2PK4/8 w - - 5 43|b3e3 e5c4 d2e2 c4e3 e2e3 g4g3|1047|fork
03OqO|4Q3/6k1/8/p4Bp1/P2PQ3/4P3/5qK1/4b3 w - - 5 50|g2h3 f2g3|1056|mateIn1
03U5L|r1b1k2N/pppp2pp/2n5/3Qp3/2B5/8/PPP4P/RNB1q1Kn w q - 2 12|c4f1 e1f2 g1h1 f2f1|1035|deflection mateIn2
03XGl|r2q1rk1/1bpn2b1/pp4Q1/5p2/2BPp3/P6P/1PP2PPN/R4RK1 b - - 4 18|g8h8 g6h5 g7h6 h5h6|1064|mateIn2
03Xkm|4rk2/4p3/4QPp1/2pP2N1/qp2P3/1p6/8/K2R3R w - - 1 34|a1b1 a4a2 b1c1 a2c2|1078|mateIn2
03c5v|r4nk1/p4q2/2p1p1pQ/2ppP3/r7/6R1/PPP4P/6RK b - - 1 26|a4f4 g3g6 f8g6 g1g6 f7g6 h6g6|1099|exposedKing
03eh3|r5rk/1bq2pp1/p4n1p/2p2BQ1/1p3p2/3p3R/PPP3PP/R5K1 b - - 1 24|f6e4 h3h6 g7h6 g5h6|1089|mateIn2 sacrifice
03sFl|r1b2rk1/1p3ppp/p3p3/3p4/3Q4/3B4/PPq2PPP/1R3RK1 b - - 1 16|c2d2 d3h7 g8h7 d4d2|1057|discoveredAttack
03t41|r2r2k1/3n1ppp/p2QN3/6q1/4b3/8/PPP1N1PP/1K1R3R b - - 0 18|f7e6 d6e6 g8h8 e6e4|1058|fork
0416t|7k/1Q4bp/6p1/8/8/8/5RPP/q5K1 w - - 1 27|f2f1 g7d4 g1h1 a1f1|1044|deflection mateIn2
044Gb|6k1/5ppp/p1p5/1pb1P1q1/8/1BP4Q/PP1r1PPP/4R1K1 w - - 0 24|e5e6 c5f2 g1f1 f2e1 e6f7 g8f8|1077|fork
049fm|r1b2rk1/1pq2ppp/p2b1n2/2p5/2B5/2N4P/PPPB1PP1/2KRQ2R w - - 3 15|d2g5 d6f4 g5f4 c7f4 e1d2 f4c4|1033|fork
04CtU|rn2k2r/pp1q1ppp/3bbn2/2pp2N1/8/6P1/PPPP1PBP/RNBQR1K1 w kq - 8 9|g2d5 f6d5 g5e6 f7e6|1062|hangingPiece
04HsY|2r5/p4pk1/1p2pqp1/3b4/6Q1/1Pr3N1/P4PPP/1R3RK1 b - - 6 26|c3c2 g3h5 g7f8 h5f6|1073|pin
04cQs|2k4r/ppqb1Q2/1np5/8/2P2P1p/1B2N2P/PP4r1/R4RK1 w - - 0 22|g1g2 d7h3 g2h3 c7f7|1065|discoveredAttack
04dLQ|r4r1k/6pp/8/8/1p2Q3/P2PB3/1Pq2PPP/RN4K1 w - - 0 22|e4b4 c2d1 b4e1 d1e1|1025|mateIn2
04dnJ|3rkb1r/1p2npp1/p6p/n1p1Pb2/P4B1P/2P2N2/1P1N1PP1/R1K2B1R w k - 1 14|d2c4 a5b3|1033|mateIn1
04e55|2krr3/1pp2p1p/p1b3p1/6qn/2BbP3/2N2P2/PP1BQ1PP/2RR2K1 w - - 1 19|g1h1 h5g3 h2g3 g5h5|1047|clearance mateIn2 sacrifice
04sGR|r1b4r/1p1p1pp1/p1n1kb1p/4pN2/2P1P3/5N2/PP3PPP/2KR1B1R b - - 0 14|g7g6 d1d6|1049|mateIn1
053LP|3rr1k1/pbp2ppp/1p6/nNnP2q1/2P5/P6P/1B2BPP1/1R1QR1K1 b - - 12 21|a5c4 e2c4 e8e1 d1e1|1055|hangingPiece
05CdA|r1b2rk1/2p2pp1/p1n4p/2b5/2P1B3/PP2P1qP/1B1N4/R2QK1NR w KQ - 0 16|e1e2 g3e3 e2f1 e3f2|1079|mateIn2
05Ljb|3rk2r/p1QNnppp/2p5/4p3/4q3/8/PP3PPP/3R2K1 b k - 1 20|e4f5 d7f6 g7f6 c7d8|1041|mateIn2
05Nbl|6k1/1p1n1pbp/1q1p1np1/4P1B1/p3P3/5B2/PP2NPPP/2Q3K1 b - - 0 20|d7e5 c1c8 g7f8 g5f6|1071|deflection
05Pzc|rnb2rk1/pp4pp/2p5/3p1p2/3Pn2q/2NBPP2/PP4Pb/R1BQRNK1 w - - 0 13|f1h2 h4f2 g1h1 e4g3|1065|mateIn2
05bPj|r7/1p2b2k/pq4p1/4pr1n/2P2p2/PN1Q1P2/1P1B2PP/3R1R1K w - - 3 22|d2a5 h5g3 h2g3 f5h5|1057|clearance mateIn2 sacrifice
05hdy|4R3/kpp4p/8/1p6/4Pr2/1P3n1R/P2P4/3K4 w - - 0 35|d1e2 f3g1 e2e3 g1h3|1084|fork
05hpp|5q1k/7p/p5p1/1p1B4/3b1P2/7P/P2Q3K/8 b - - 1 33|d4c5 d2c3 f8g7 c3c5|1050|deflection
05nFU|2k3rr/1pq2p2/p1pbpQ2/P4p1p/2P5/8/1PP2PP1/3RR2K b - - 3 26|g8g6 f6h8 c7d8 h8d8|1099|hangingPiece
05nfZ|N7/1p2b3/2np2kp/p1p1pqp1/8/P1Pr3P/1PQ2PP1/1R3RK1 w - - 0 25|g2g4 d3g3 f2g3 f5c2|1022|discoveredAttack
05soM|6k1/5p2/Q5pK/7P/2P1P3/p7/6q1/8 b - - 2 43|g2e4 a6c8 e4e8 c8e8|1081|mateIn2
05t9P|r1b2rk1/pp1pqpp1/2n2n1p/4p3/2B1P3/2N5/PPP2PPP/R1BQ1RK1 w - - 2 10|f2f4 e7c5 g1h1 c5c4|1088|fork
05uZY|6k1/pp6/2p3pp/4Npq1/3Pp3/2P5/PP1bQP2/5K2 b - - 1 28|d2f4 e2c4 g8h8 e5f7 h8g7 f7g5|1097|exposedKing fork
05ykT|1k6/2pr1p2/6p1/p3P2p/P2PqP2/Q5P1/1PPR2P1/1K6 w - - 9 30|a3c5 e4e1 b1a2 e1d2 c5b5 b8c8|1025|fork
062su|8/8/4k3/2p3R1/3bBp2/4rP1P/2P1K1P1/8 w - - 3 39|e2d2 d4c3 d2c1 e3e1|1023|mateIn2
069lM|r2qk2r/pb1p1pbp/2p2np1/4p3/N1B1P3/8/PPP1QPPP/R1B1K2R w KQkq - 2 10|a4c5 d8a5 b2b4 a5b4 c1d2 b4c5|1090|fork
06APo|2b2rk1/p3p1bp/2pp2p1/1q6/3BQ3/1P6/PP3PPP/1K1R3R w - - 0 20|d4g7 c8f5 g7f8 f5e4|1098|pin
06PPM|1r3rk1/QPp2ppp/3p4/7q/2B1Pn2/2N2P2/PP3P1P/R5RK w - - 7 19|a7d4 h5f3 g1g2 f3g2|1034|mateIn2
06Qtv|r1bqk1nr/ppp2p1p/6p1/3pb3/8/2N1PP2/PPP3PP/R2QKBNR w KQkq - 0 8|d1d5 e5c3 b2c3 d8d5|1052|intermezzo
06X5t|5rk1/p4q1p/1p4p1/4Q3/8/P1P1P3/1P4PP/R5K1 w - - 1 23|e5e4 f7f2 g1h1 f2f1 a1f1 f8f1|1082|backRankMate mateIn3 sacrifice
06o50|5rk1/ppp3p1/8/2P1R1K1/2r3B1/P7/6bP/R7 b - - 2 28|g2c6 g4e6 g8h7 e6c4|1021|fork
06q9g|r2b1rk1/2qn1ppp/2p5/1pPp1N2/1P1Pp1QP/4P3/5PPN/R4RK1 b - - 2 23|a8a1 g4g7|1056|mateIn1
06v4c|2kr1b1r/1p3p2/pq1p1p2/3bp2p/2B1P3/1P3P2/1PPQ2PP/2KR2R1 w - - 0 16|c4d5 f8h6 d2h6 h8h6|1064|pin
06xMJ|4r1k1/ppp1nppp/8/8/2BP2n1/1PBQ1N1q/P4P2/R5K1 w - - 2 19|f3e5 h3h2 g1f1 h2f2|1038|mateIn2
07CmO|3q1rk1/pp2bppp/2rp1n2/1N2n3/2P2B2/1P3PP1/P5BP/R2Q1RK1 w - - 1 16|b5a7 d8b6 g1h1 b6a7|1094|fork
07FmD|r1b1q2k/ppp1n3/3p1r1P/3BppQ1/2P5/3P2P1/PP2PP2/R3K2R b KQ - 1 18|e7d5 g5g7|1024|mateIn1
07I7d|r3kb1r/pppq1ppp/2n1b3/3np3/2B5/P1NP1N2/1PP2PPP/R1BQK2R w KQkq - 1 8|f3e5 c6e5 c4d5 e6d5 c3d5 d7d5|1097|hangingPiece
07Q5H|r1b1k2r/ppp2pp1/2pq4/2b1n2p/4P3/3P1N1P/PPP1BPP1/R1BQ1RK1 w kq - 7 11|c1f4 e5f3 e2f3 d6f4|1060|discoveredAttack
07QDy|4r1r1/pp3p1k/5p1p/6q1/8/P1P2R2/5PPQ/4R1K1 w - - 10 27|e1e8 g5c1 e8e1 c1e1|1038|mateIn2
07qkL|3R4/pp3Npk/7p/n7/8/4PN1P/PP3nPK/2r5 w - - 0 24|d8d2 c1h1 h2g3 f2e4 g3f4 e4d2|1002|fork
0815n|4r1k1/pp3p2/5PpR/3p1q2/3P4/6P1/P2Q2KP/8 b - - 2 35|e8c8 h6h8 g8h8 d2h6 h8g8 h6g7|1042|attraction mateIn3 sacrifice
084gV|6k1/p5p1/1n6/2Q5/2Pp2qp/3P1NN1/P5K1/8 w - - 0 41|c5d4 g4g3 g2h1 g3f3|1011|deflection
08SIl|rn1k3r/pbqp1Q1p/1p2pp2/8/3P4/2PB4/P4PPP/2R2RK1 b - - 1 18|d7d5 f7f6 c7e7 f6h8|1048|fork
091Wn|rnbqk2r/pp3pp1/5b1p/2pp4/8/2NP2P1/PPP2PBP/R2QK1NR w KQkq - 0 9|g2d5 f6c3 b2c3 d8d5|1031|intermezzo
001wR|6nr/pp3p1p/k1p5/8/1QN5/2P1P3/4KPqP/8 b - - 5 26|b7b5 b4a5 a6b7 c4d6 b7b8 a5d8|1163|mateIn3
001xl|8/4R1k1/p5pp/3B4/5q2/8/5P1P/6K1 b - - 5 40|g7f6 e7f7 f6e5 f7f4|1163|skewer
003eP|8/r1b1q2k/2p3p1/2Pp4/1P2p1n1/2B1P3/NQ6/2K4R b - - 1 36|h7g8 h1h8 g8f7 h8h7 f7e8 h7e7|1184|exposedKing skewer
0048h|4r3/p5k1/2p2R1p/2Pp4/1P1pr1P1/P6P/8/3R3K w - - 1 35|f6c6 e4e1 d1e1 e8e1 h1g2 d4d3|1175|exposedKing
004Lu|8/p1p4p/4Pk2/2PP1p1P/1r3r2/5B2/P3RK2/8 b - - 3 38|f6e7 d5d6 c7d6 c5d6 e7d6 e6e7|1100|exposedKing
0050w|5rk1/1p2p1rp/p2p4/2pPb2R/2P1P3/1P1BKP1R/8/8 b - - 4 30|g7g3 h3g3 e5g3 h5g5 g8f7 g5g3|1104|fork
00AB1|8/7Q/3p1kp1/1p6/2b5/2P4P/5PPK/4q3 b - - 8 36|e1c3 h7h8 f6e6 h8c3|1129|skewer
00Aas|3r1rk1/1p2q1pp/5p2/8/1P1n4/6Q1/PPbB1PPP/R2B1RK1 w - - 9 20|d1c2 d4e2 g1h1 e2g3 f2g3 d8d2|1128|fork
00Bul|rnbqk2r/pp3ppp/5n2/3pN3/2B5/2P5/P1PPQPPP/R1B1K2R b KQkq - 1 8|d5c4 e5c6 c8e6 c6d8|1191|discoveredAttack
00Hut|r4rk1/4p1bp/3p2p1/q1pP1P2/4QP2/4B3/1p5P/1BKR3R w - - 0 22|c1c2 a5c3|1179|mateIn1
00ICz|2k2rr1/1p1q3p/1p2p3/1NbpQ3/P1p2P2/6P1/6KP/R4R2 b - - 0 31|f8f5 b5a7 c8d8 e5b8 d8e7 b8g8|1181|skewer
00SgB|b3rrk1/qn2R3/1p3ppp/1P1p4/1Q1PnB2/P3P3/4BPPP/5RK1 b - - 0 28|e8e7 b4e7 f8f7 e7e8 g8g7 f4h6|1171|exposedKing
00SyL|1rb2rk1/4bppp/p1n1p3/1p1qP3/7N/P5P1/1PQ2PBP/R1B2RK1 b - - 1 15|d5c5 c2c5 e7c5 g2c6|1182|capturingDefender
00Ta0|4k3/1R6/6p1/4Np1p/7P/2r3PK/5b2/8 w - - 11 47|e5g6 c3g3 h3h2 g3g6|1163|fork
00UHZ|3n2k1/6p1/pp3p1p/8/2r1NR1P/6P1/1PP5/1K6 b - - 1 32|d8e6 e4f6 g7f6 f4c4|1110|discoveredAttack
00fwM|Qn1qk2r/p4ppp/2p5/2bn4/4pPb1/2N5/PPPP2PP/R1B1KBNR w KQk - 1 9|h2h3 d8h4 g2g3 h4g3|1178|mateIn2
00jPw|r3r1k1/ppp2p2/1b5Q/3PP2n/2B3bq/2N5/PP4PP/R4R1K w - - 1 18|f1f7 h5g3|1130|mateIn1 pin
00l68|3k2Q1/q7/3pB1p1/2pP1p2/2P2P2/rp2PK1P/8/8 b - - 2 37|d8c7 g8c8 c7b6 c8c6 b6a5 c6b5|1190|mateIn3
00n3G|1k4r1/7p/1p4r1/pPp1qp2/P1Pp1R2/3Q2NP/2P4K/5R2 w - - 4 32|f1f3 g6g3 f3g3 e5f4|1151|deflection pin
00sw5|3r2k1/1p3pp1/pq1b3p/3P4/P7/3Q1N2/1r3PPP/R2R2K1 w - - 0 23|a1b1 b6f2 g1h1 f2g2|1168|mateIn2
00u3h|8/2p2rkp/1p4p1/p2PQ3/2P3P1/1P1q1B1P/P1n3K1/8 b - - 7 41|g7h6 g4g5|1178|mateIn1
00zNz|r1bqk2r/pp1np1bp/2p3p1/3pNB2/3P1B2/4P3/PPP2PPP/R2QK2R b KQkq - 0 10|g6f5 d1h5 e8f8 h5f7|1126|mateIn2
014vH|4k3/pp3p1Q/1q2pP2/3p4/3P4/bP3NN1/r1n3PP/5RK1 w - - 1 25|f3e5 b6d4 g1h1 d4e5|1161|fork
01GXf|r3k2r/pR2bppp/4p3/3N4/8/8/P4PPP/4R1K1 b kq - 0 20|e7f6 d5c7 e8f8 c7a8|1141|fork
01LPz|8/p6k/2pr2p1/4Np1p/4n2P/2n1P1P1/P4PB1/2R3K1 w - - 4 37|g2e4 c3e2 g1g2 e2c1|1124|fork
01M89|8/2p5/1p2B3/p7/5r2/P4pN1/1PP4k/1K4R1 w - - 1 59|g3e2 f3e2 g1e1 f4f1 b1c1 f1e1|1175|hangingPiece pin
01NfS|r3k2r/pp2bppp/2pQ4/2Bn4/6P1/3P4/PPP4P/1K2R1Nq b kq - 3 19|a8d8 e1e7 d5e7 d6e7|1157|mateIn2
01WoU|6k1/1p4pp/p3r3/2b1r3/5N2/2P5/PP2n1PP/2B1RR1K w - - 4 26|f4e6 e2g3 h2g3 e5h5|1137|mateIn2 sacrifice
01Xg6|B2Qnk1r/p1p2pp1/6q1/2b5/5B2/2P2Np1/PP2P2P/R4R1K w - - 0 19|b2b4 g3g2|1196|mateIn1
01Y2F|r3kb1r/pp1q1ppp/4p3/4Pn2/3pN3/2P4P/PP3RP1/R1BQ2K1 w kq - 0 15|f2f5 e6f5 e4d6 f8d6|1126|hangingPiece
01awh|3r3k/pQ2b1pp/8/8/2p2q1n/2B2p2/PP3P1P/1K4NN w - - 0 27|b7e7 d8d1 b1c2 f4c1|1120|fork mateIn2
01bwq|r1b2k1r/pppq1ppp/1n6/1B1PQ1B1/8/2P5/P4PPP/R3K2R b KQ - 2 15|d7d6 e5e8|1181|mateIn1
01fHH|r4rk1/pp3ppp/2p2q2/3p4/4n3/1P1BQN2/1K3PPP/3R3R w - - 2 18|b2c2 f6c3 c2b1 c3b3|1112|deflection
01gFv|2rr2k1/1p3pp1/p4q1p/8/1P2P3/P2B4/6Q1/R2R3K w - - 1 31|d1f1 f6h4 g2h2 h4h2 h1h2 d8d3|1166|exposedKing
01mxD|rn3rk1/p1b2ppp/1p1qp3/3p2n1/1P1P4/PN1QPN2/5PPP/R3BRK1 w - - 6 17|b4b5 g5f3 g2f3 d6h2|1173|mateIn2
01nyk|8/1k6/1P2p1p1/2KpP3/7P/8/8/8 w - - 1 48|c5d6 d5d4 d6e6 d4d3|1169|quietMove
01p5M|1r6/p1p2n2/1pk2Pp1/6r1/8/2N5/PPP4K/3R1R2 w - - 2 24|f1g1 b8h8|1139|mateIn1
01q3y|rnb2r2/ppp2B1k/3p3p/2b4Q/4P3/3P4/PP1NKPPP/q7 b - - 0 14|a1b2 h5g6 h7h8 g6h6|1133|deflection mateIn2
01uSL|q7/5pkp/1n2pnp1/2p1p3/1p6/1P1PNN1P/2PQ1PP1/6K1 w - - 0 24|f3e5 a8a1 e3f1 a1e5|1173|fork
01w3s|r4r1k/ppp1q1pp/6N1/5Q2/2B5/2P5/P1P2PPP/2KR4 b - - 2 21|h7g6 f5h3 e7h4 h3h4|1171|mateIn2
01xk5|r3k2r/pp1n1pp1/4p3/3pPnPp/2pP1Q1P/2B2N2/qPPK1P2/3R3R b kq - 5 19|g7g6 d1a1 a2a1 h1a1|1164|trappedPiece
01yqP|2k5/5p2/p1B2p2/8/2P1N1K1/3p2P1/PP6/5r2 w - - 0 33|c6a4 f6f5 g4h3 f5e4|1150|fork
022Dh|5r2/p3p1kp/1p4p1/4rp2/2P5/3P1Q1P/R3K1P1/2q2BNR w - - 7 32|e2f2 c1e1|1184|mateIn1
0240A|3b4/3P1k2/2pB4/1p1b2p1/2pK2B1/2P5/P4P2/8 w - - 2 47|d4e5 d8f6 e5f5 d5e6 f5e4 e6g4|1170|deflection skewer
02BZl|2k5/2p2B2/pp3Q1p/1K2p3/1B2P3/3r1Pr1/P1q5/R2R4 w - - 0 30|b5a6 c2a4 b4a5 a4a5|1183|fork mateIn2
02IJi|3r2k1/p6p/1p1q2p1/3P1p2/8/3Q2PP/P4P2/4R1K1 b - - 1 28|d6d5 e1e8 d8e8 d3d5|1154|deflection
02MwE|4rnk1/pb2r1pp/1p1q1p2/5P2/2BppN2/7R/PP1Q2PP/4R1K1 b - - 1 24|g8h8 f4g6 f8g6 f5g6|1161|pin
02Nya|3k3r/ppp2Bb1/2nRQ2p/q5p1/5p2/8/PPP2BPP/3N2K1 b - - 0 20|c7d6 e6d6 d8c8 f7e6|1142|mateIn2
02P4S|r1bq1rk1/ppp3p1/7p/4pp1Q/2PPp3/P3P1P1/1PnNKPP1/3R1B1R w - - 0 15|d4e5 d8d3|1107|mateIn1
02T47|r3k1nr/pp1qppbp/2p3p1/4B3/3P4/2N2Q2/PPP3PP/R3R1K1 b kq - 4 14|g8f6 e5f6 g7f6 f3f6|1111|pin
02TQx|6k1/5pp1/7p/2N5/2R1N3/5nPK/5P1P/6r1 w - - 9 39|h3g4 f3e5 g4f4 e5c4|1100|fork
02W8D|7R/8/8/p7/PpK4p/1P6/5bk1/8 w - - 0 78|h8h4 f2h4 c4b5 h4d8|1160|hangingPiece
02WG2|1r2r2k/pp2Np1p/6p1/2p1R1Q1/3b4/8/PPP2PK1/3q4 b - - 3 23|d4e5 g5e5 f7f6 e5f6|1145|mateIn2
02WQZ|5rk1/3P1pbp/q3p1p1/r2p4/1Q3P2/N1P1B3/PP4PP/R5K1 b - - 2 23|a5a4 b4f8 g7f8 d7d8q|1154|promotion
02YZr|1bK5/pP3p2/B7/1P4p1/6k1/7p/8/8 b - - 1 43|h3h2 c8b8 h2h1q b8a7 h1d1 b7b8q|1134|promotion
02Zr8|2k5/p1p2ppp/2R5/8/8/6Pb/PPQ1qb1P/R5K1 w - - 0 22|g1h1 e2f3|1165|mateIn1
02cdm|r2qk1nr/p2b1ppp/2pbp3/2ppN3/5P2/1P2P2P/PBPP2P1/RN1QK2R b KQkq - 2 9|f7f6 d1h5 g7g6 e5g6 h7g6 h5h8|1194|pin trappedPiece
02ejp|8/8/1kN3R1/6Bp/b3pp1P/2K2P2/6r1/8 b - - 0 37|a4c6 g5d8 b6b7 g6g2|1121|discoveredAttack
02hB2|r7/5p2/7p/3R2p1/6P1/2k1P2P/5r2/K2B3R w - - 1 37|a1b1 f2b2 b1c1 a8a1|1109|mateIn2
02lQd|8/p1B5/1pn3k1/2p4p/3b3K/5P2/P7/3R4 w - - 1 33|d1e1 d4f2 c7g3 f2e1|1154|fork
02m0s|8/p3kpp1/8/3R1r2/8/4P1Q1/PPr4n/5K1R w - - 8 32|f1g1 f5f1|1163|mateIn1
02qUN|7r/ppp1k1p1/7p/4N3/8/2P5/P1P2PbP/2KR4 b - - 0 18|g2h3 e5g6 e7f6 g6h8|1166|fork
02uft|r1b1k1r1/ppp2p1p/2q2B2/2b1Pn2/1PP1K2N/8/P5PP/R2Q1B1R w q - 1 17|e4f4 c5e3|1121|mateIn1
02vTI|2k3r1/2p2pq1/p3p3/3p4/1PnP1P2/P1N1P3/4QKP1/R4R2 w - - 7 32|f1g1 g7g3 f2f1 c4e3 e2e3 g3e3|1158|deflection
02wWR|rn2r3/pbppk1pp/1p6/2b1N3/3p1B2/5N2/PPP2PPP/4RRK1 b - - 13 17|e7d8 e5f7 d8c8 e1e8|1160|deflection discoveredAttack mateIn2
02weX|r1b2rk1/pp1pqpbp/6p1/3nP3/2p2P2/P5Q1/1PP1B1PP/RNB2RK1 w - - 0 13|e2c4 e7c5 g3f2 c5c4|1187|fork
02zar|r1bk1r2/pppp2pp/8/2PNnq2/5Q2/8/PPP3PP/R1B1R1K1 w - - 1 17|f4e5 f5f2 g1h1 f2f1 e1f1 f8f1|1160|backRankMate mateIn3 sacrifice
033rG|5r1k/1p3qbp/6p1/2P5/1P1Q4/8/6PP/3R1NK1 w - - 1 29|d4d6 f7f2 g1h1 f2f1 d1f1 f8f1|1183|backRankMate deflection mateIn3
034YX|4r2k/pp3R1p/2np2p1/2n1q3/8/1BP2Q1P/PP4P1/7K b - - 11 34|c5b3 f7f8 h8g7 f3f7 g7h6 f8e8|1194|fork
034rS|2r1k2r/5pbp/1Q4p1/Bp2p3/2q5/8/PP3PPP/1K1RR3 b k - 0 25|e5e4 d1d8 c8d8 b6d8|1194|mateIn2
034yb|3r1r1k/p1p2p1P/4p1p1/4P3/2n4Q/P3BK2/q5P1/nR6 b - - 2 26|c4e3 h4f6 h8h7 b1h1 h7g8 h1h8|1185|exposedKing mateIn3
035m4|4r3/5k2/6R1/5PP1/8/r4K2/4p3/4R3 w - - 0 37|f3g4 e8e4 g4h5 a3h3|1138|mateIn2
03726|r3q2k/6b1/p5pp/1nQ1Nr2/5P2/2P5/PP4PP/R3R1K1 b - - 0 23|a8c8 e5g6 e8g6 c5c8|1124|deflection
038TX|3r2k1/5ppp/brn1p3/2Q5/8/Rp1q1NB1/3N1PPP/1R4K1 w - - 1 25|c5b6 d3b1 d2b1 d8d1 f3e1 d1e1|1140|backRankMate clearance fork mateIn3 sacrifice
03E3Y|2rr2k1/p6p/1p4p1/5p2/4pP2/PN4P1/1P4NP/1K5R w - - 0 25|g2e3 d8d3 h1e1 d3b3|1188|fork
03JlF|5rk1/2p3p1/p1q1pn1p/1p2p3/4P2P/1QP2N1P/PP4P1/3R2K1 w - - 1 27|f3e5 c6c5 d1d4 c5e5|1193|fork
03KUd|1qr1k3/1p4rp/p1n1Q3/8/8/P5P1/1P3PP1/2RR2K1 b - - 0 23|g7e7 e6g8|1148|mateIn1
03U7I|5r1k/r2n1p1p/p2pb1p1/1p6/3qP1N1/P2B1Q2/1P4PP/R4R1K b - - 5 21|d7e5 f3f6 h8g8 g4h6|1168|mateIn2
03UTN|r1r3k1/p3pp1p/2q3p1/3RNn2/5P2/5Q2/5P1P/4R1K1 b - - 12 32|c6b7 d5d8 c8d8 f3b7|1110|discoveredAttack
03jES|6r1/4k3/R3P3/p2p1R2/P2Pn2r/6P1/6K1/8 b - - 0 47|h4g4 f5f7 e7e8 a6a8|1112|mateIn2
004LZ|8/7R/5p2/p7/7P/2p5/3k2r1/1K2N3 w - - 3 48|e1g2 c3c2 b1a2 c2c1q h7d7 d2e2|1215|deflection promotion
005Bm|4rk2/p1q5/1p3Q1b/8/1p5N/2P1p3/P3P3/2K5 b - - 0 43|c7f7 h4g6 f8g8 f6h8|1284|mateIn2 pin
00AdI|3r4/4kp1p/1PQ1p1p1/p3b3/1p2P2P/1P6/6PK/8 w - - 1 36|h2h3 d8d3 g2g3 d3g3 h3h2 g3c3|1289|discoveredAttack
00AhO|r1b2rk1/2q2p1p/1p2pbp1/pP6/2P1Q3/P2B1N2/5PPP/3R1RK1 w - - 0 20|e4a8 c8b7 a8a7 f8a8 a7a8 b7a8|1270|clearance trappedPiece
00Bp0|1r2kr2/pp3p1p/2b1pn2/4N3/2P5/1N1B4/P3KP1P/6R1 b - - 4 21|f6e4 e5c6 b7c6 d3e4|1230|capturingDefender
00H1C|r3r3/1kpRnqpp/p4p2/Qp2P2P/1N6/4Pb2/PPP3P1/2K2R2 b - - 0 22|e7c6 a5c7|1258|mateIn1
00KYU|3r4/p2n2kp/1p2Bpp1/2r2N2/4q3/6QP/P5P1/5R1K b - - 1 40|g7f8 g3d6 f8e8 d6e7|1289|mateIn2
00L4x|1r4k1/4Ppbp/p5p1/2q5/p2n4/P2Q2B1/r2N1PPP/3KR2R b - - 0 27|g7h6 e7e8q b8e8 e1e8|1206|promotion
00MFe|3r3k/p5pp/2r2q2/2p4Q/8/8/P5PP/3R1R1K b - - 5 29|d8d1 h5e8 f6f8 e8f8|1253|mateIn2
00NUS|4rk2/pbp2pp1/1p1b4/3P1q2/QPBPN3/1KP2P2/P5r1/R3R3 w - - 0 25|e4d6 f5c2 b3a3 c2b2|1244|mateIn2
00QZ3|r1bq3r/ppppnkpp/2n5/b5N1/4P3/B1P5/P4PPP/RN1QK2R b KQ - 1 9|f7f8 d1f3 f8e8 f3f7|1241|mateIn2
00TQf|4r1k1/p1R1n2p/4N3/5rK1/8/6PP/P3R3/8 w - - 3 46|g5g4 h7h5 g4h4 e7g6|1230|mateIn2
00Ybq|2rr4/4kp2/p3p2q/1p3nNP/3PQP2/P1N5/1P3K2/6R1 b - - 0 34|d8d4 e4b7 d4d7 b7c8|1238|fork
00ZSd|2R5/5pk1/pb4p1/1p1q4/3P1P1p/P3r2P/1PQ3P1/3R2K1 w - - 6 45|g1h1 e3h3 h1g1 b6d4 d1d4 d5d4|1250|pin
00ZeT|1Q1k4/4r3/2q4p/2p1pp1P/2Bb4/1P6/P6K/4R3 b - - 4 43|d8d7 c4b5 c6b5 b8b5|1280|pin
00mFI|4r2k/2q1r3/2p4Q/p5P1/1p1Pp1P1/2P1N2P/PP6/4bRK1 b - - 0 28|e7h7 f1f8 e8f8 h6f8|1255|mateIn2
00qoE|1n1q2rk/p3b1p1/1pr1p1RB/2p1P3/4N3/2PP1N1P/P3B2K/6R1 b - - 0 28|g7h6 g6h6|1277|mateIn1
00tB9|1k1r3r/1bq1b1p1/p2p4/2nBp1P1/4P3/4BP2/1PPQN3/2KR3R w - - 3 24|d5b7 c5b3 c1b1 b3d2|1277|pin
013hi|2k5/bpp2B2/p1np4/4pR2/PP2P1q1/1NPP2P1/5RK1/8 b - - 6 30|a7f2 f7e6 c8d8 f5f8 d8e7 e6g4|1267|discoveredAttack fork
015mX|r3k2r/1ppqb2p/p1b1N1p1/3pPR2/3P2Q1/2P5/PP4PP/RNB3K1 b kq - 0 14|g6f5 g4h5|1258|mateIn1
0184P|1r6/3R2p1/p5kp/1p2p2N/2Pn2K1/1P6/P5PP/8 b - - 2 30|b5c4 d7g7|1208|mateIn1
018Iz|8/3P4/8/1kP2pbP/8/5K2/8/8 b - - 0 51|b5c5 h5h6 c5c6 h6h7 c6d7 h7h8q|1265|promotion
01EUl|r2qk2r/ppp2pp1/2p2n2/7p/3bP1b1/2N3Q1/PPP2PPP/R1B1KB1R w KQkq - 0 9|h2h3 d4c3 g3c3 d8d1|1278|clearance mateIn2
01GBu|5r1k/3p2bp/p4pp1/qp1br3/4P3/1Q4B1/PP2RPPP/4R1K1 w - - 0 23|e4d5 a5e1 e2e1 e5e1|1209|backRankMate mateIn2 xRayAttack
01J3q|r3r1k1/ppq1ppb1/2p3nN/2Pp3p/3Pn2N/1P2P2P/PB3QP1/R4RK1 b - - 9 23|g7h6 f2f7 g8h8 h4g6|1238|fork mateIn2
01NPD|8/5p2/6pk/3PQp2/8/p3PP2/6PK/4q3 b - - 6 39|a3a2 e5h8 h6g5 f3f4 g5g4 h8h3|1259|mateIn3
01U4x|r3k2r/ppp2ppp/n3b3/1N1p1q2/3P4/1BP5/PP4PP/R1BQ3K b kq - 0 14|c7c6 b5d6 e8d7 d6f5|1202|fork
01Yqt|8/2p5/3b2kp/3p2p1/P3p1K1/1P2R2P/1B4P1/8 w - - 2 36|h3h4 h6h5 g4h3 g5g4|1249|mateIn2
01dU7|6k1/5p1p/Q3p3/1p3q2/3r3P/P5P1/5P2/4R1K1 b - - 0 37|d4d2 a6c8 g8g7 c8c3 f5f6 c3d2|1221|fork
01eyQ|r2qk2r/3pppb1/p5pp/1p1n4/3p3B/3P1Q2/PPP2PPP/R3RBK1 b kq - 1 14|d5f6 h4f6 g7f6 f3f6|1273|pin
01fz7|r2qkb1r/pp1Npppp/4b3/1Np5/Q1P5/8/PP1P1PPP/R1B1R1K1 b kq - 0 13|e6d7 b5d6|1224|mateIn1 pin smotheredMate
01gkL|r1b2bkr/ppp2Np1/3pPq1p/4n3/3Q4/8/PPP2PPP/RNB1K2R w KQ - 2 12|f7h8 e5f3 g2f3 f6d4|1216|discoveredAttack
01jao|2kr3r/ppp2ppp/2nbp3/6B1/P2P2n1/2N2N1q/1PP1BP2/R2QR1K1 w - - 2 14|e2f1 d6h2 g1h1 g4f2|1273|deflection mateIn2
01uDg|1q2nr1k/5p1p/4NP2/p7/5p1Q/4R3/1PP3PP/1K6 b - - 0 32|f4e3 e6f8 e8f6 h4f6|1267|hangingPiece
01zU8|6k1/3bnppp/p4n2/1pp5/8/1BNP1N2/PPP2PPP/6K1 w - - 0 19|c3e4 f6e4 d3e4 c5c4 b3c4 b5c4|1275|trappedPiece
021GH|6Q1/pp4p1/3R3p/7k/2P4n/4P2P/5qPK/8 w - - 6 37|g8g7 h4f3 h2h1 f2e1|1290|mateIn2 pin
023qj|r1b1Q1kr/pp1p1p2/5Bnp/1q4p1/5p2/8/PPP3PP/2KR3R b - - 1 20|g8h7 e8f7|1252|mateIn1
024CA|r5k1/p3prb1/4Bnp1/3p3P/q1nP1B2/1p2PPN1/PRp4R/K3Q3 w - - 1 26|h5g6 c4b2 g6f7 g8f8 a1b2 a4a2|1242|sacrifice
0284p|6k1/p5N1/6r1/1q1pp2R/4P3/4QK2/5P2/8 b - - 2 38|g8g7 e3a7 g7f6 h5f5 f6e6 a7f7|1291|exposedKing
02AeY|8/4k3/4p3/p2pP3/2pPb3/2K1P1RB/PP2r3/4N3 w - - 3 54|g3g1 e2e3 c3d2 e3h3|1295|fork
02CQe|r5k1/1b4b1/2p1p2p/pp4pQ/8/P5BP/1Pq3PN/5R1K b - - 0 24|c6c5 h5f7 g8h8 f7b7|1272|fork
02IiD|r4bkr/5N1p/p1q3p1/3np3/4R3/Q1P5/1P4PP/2B2R1K b - - 0 29|f8a3 f7h6 g8g7 f1f7|1265|mateIn2
02LLO|6k1/3q1p1p/6p1/3nN3/3Q4/P7/2RK1PPP/3r4 w - - 8 35|d2d1 d5c3 c2c3 d7d4|1280|discoveredAttack pin
02O8w|2r2rk1/5pp1/p5np/b2p4/3P4/Pq1BPN2/1PR2QPP/3R2K1 w - - 6 26|c2c8 b3d1 f2f1 d1f1 g1f1 f8c8|1292|fork hangingPiece
02Ojk|r1bq2k1/pp1nbrpp/2p1pn1B/2Pp1pN1/3P4/2N4P/PPQ1PP2/R3KBR1 b Q - 4 12|g7h6 g5e6 g8h8 e6d8|1266|discoveredAttack
02PPX|6k1/1p2npp1/p4bqp/8/P7/4BN1P/1P3PP1/3Q2K1 b - - 0 26|f6b2 d1d8 g8h7 d8e7 g6b1 g1h2|1233|fork
02SWp|Q7/6pk/7p/6PP/8/pq6/5PK1/8 b - - 0 39|a3a2 g5g6|1293|mateIn1
02TFJ|8/p5p1/4p2p/3p1k2/1n3P2/1B3KP1/P6P/8 b - - 4 42|b4d3 b3c2 f5f6 c2d3|1251|pin
02VaY|r4r2/pp1n2bk/1q1pp1R1/7p/3PP2P/6R1/PPPQB3/2K5 b - - 2 20|g7d4 d2h6|1297|mateIn1
02Vx1|r2r1bk1/1b5p/pq3Pp1/1p2N1P1/4P2Q/1PPp3P/6K1/R4R2 b - - 0 30|b6e3 f6f7 g8h8 e5g6 h8g7 h4h6|1239|mateIn3 pin
02fdp|4r2k/p1p3p1/Q6p/8/3q4/3B4/P1P2PPP/3K3R w - - 0 26|h1e1 d4a1 d1d2 a1e1|1243|mateIn2
02hO3|8/1b6/pk2p3/1p1pb3/1P2P3/P1PBK1P1/3R1Prr/1N1R4 w - - 0 35|f2f4 g2g3|1294|mateIn1
02luq|6r1/2pk1p2/p7/1p1PQP2/8/2P4q/P1B1R3/4R2K w - - 0 32|e2h2 h3f3 h2g2 f3g2|1275|mateIn2
02n1N|4r1k1/6p1/2pqpnQp/p2n4/1p1P4/6P1/PP2RB1P/4R1K1 w - - 4 33|g3g4 d5f4 g6e8 f6e8|1240|fork
02ncI|2k4r/pp3p2/2qP2p1/5p2/1P6/PQ4Kn/2p2R1P/R7 w - - 0 29|f2c2 f5f4 g3g4 f7f5|1253|mateIn2
033ej|5k2/6pp/p5p1/1r2N3/1P5n/2P2P2/P4P1P/4R1K1 w - - 1 35|a2a3 b5e5 e1e5 h4f3 g1f1 f3e5|1265|attraction capturingDefender fork
036BY|3rB1k1/p2P4/1pp1p2p/2n2pb1/2P5/P2n1R2/6PB/5R1K b - - 0 35|c5d7 f3d3 d8e8 d3d7|1273|hangingPiece
03BAr|2rq2k1/1p3p1p/p3p1pP/3pP1Q1/1P1P4/5N2/2R2PP1/6K1 b - - 0 39|d8g5 c2c8 g5d8 c8d8|1226|hangingPiece mateIn2
03Bwi|2k4r/p1p3b1/Pp1p4/1P1P1b1p/2B1rBp1/6P1/5P1P/2R2RK1 w - - 1 23|c4d3 e4f4 g3f4 f5d3|1285|discoveredAttack
03CGT|r5k1/5p2/7p/4Q3/3P1Ppq/4P2P/5RPK/8 w - - 2 43|f2b2 g4g3 h2g1 a8a1 b2b1 a1b1|1259|mateIn3
03DTp|8/2B2pk1/5q1p/1p1r2p1/pQ6/P6P/5PP1/6K1 b - - 1 39|f6d4 b4d4 d5d4 c7e5 g7g6 e5d4|1252|attraction fork
03LO0|r2qkbnr/pp2pppp/2np4/2p5/Q1b5/4P1P1/PP1PNPBP/RNB1K2R b KQkq - 1 6|c4e2 g2c6 b7c6 a4c6 d8d7 c6a8|1254|deflection
03NlW|r2q2k1/p1p1b1pn/2pp3p/5r1P/8/2N5/PPPBQPP1/R3K2R b KQ - 1 14|e7f6 e2e6 g8h8 e6f5|1264|fork
03Qdr|r6r/1p1kbpp1/6p1/p1pp4/6P1/P2P3P/1PP2PK1/R1B1R3 b - - 3 19|h8h4 e1e7 d7e7 c1g5 e7d7 g5h4|1277|attraction exposedKing fork sacrifice
03RXa|2kr3r/Qpp2p2/p1p5/q2b3p/8/B2P3P/1PP5/2K1R2R b - - 5 22|d5h1 a7a8 c8d7 e1e7|1284|mateIn2
03VbK|r1bqkb1r/pp3pp1/5p1p/3p4/3N4/2NQ4/PPP2PPP/R3K2R b KQkq - 1 10|f8b4 d3b5 c8d7 b5b4 d8e7 b4e7|1286|fork
03Xd6|r1b1r3/ppp2p2/3pk3/4n1B1/8/2N4Q/Pq4PK/5R2 b - - 9 28|f7f5 h3f5|1207|mateIn1
03ZZt|2Q5/6k1/p5p1/1pR2p2/1P3Pr1/8/1P2K1r1/8 w - - 1 41|e2d3 g4g3 d3d4 g2d2 d4e5 g3e3|1296|exposedKing mateIn3
03haq|r2q1r2/4b1pk/2p3p1/pp4Pp/5Pn1/PB1PB3/1PP1Q3/2KR3R b - - 2 21|g4e3 h1h5 g6h5 e2h5|1233|mateIn2 sacrifice
03i36|r4rk1/pQp3p1/3p1q1p/2b1pb2/8/2PP1N2/PP1N1PPP/R4RK1 b - - 0 18|f5d3 b7d5 g8h8 d5d3|1292|fork
03jNq|r1b2rk1/5p2/p2pp1p1/1pq1n1bP/4P3/1NNB2Q1/PPP5/2K2R1R w - - 0 20|g3g5 e5d3 c2d3 c5g5|1211|discoveredAttack
03mE3|r6r/1ppbk3/1b1p4/pP1Ppnq1/P1P1N3/3P2p1/4N1PP/R2Q1R1K w - - 0 24|e4g5 h8h2|1214|mateIn1
03ujt|5r1k/1Qp3pp/5q2/p3N3/3r4/P7/1P3PPP/5RK1 w - - 0 22|b7c7 f6f2 f1f2 d4d1 f2f1 f8f1|1290|mateIn3 sacrifice
03ytg|5k2/ppp2qp1/8/3p2B1/3P4/2P3nP/PPQ3P1/6K1 w - - 3 25|c2f2 f7f2 g1f2 g3e4 f2f3 e4g5|1200|attraction fork
042LP|rk6/p1R2Q2/2ppN2B/3q4/4K3/6rP/6P1/8 w - - 4 38|e4f4 d5e5|1281|mateIn1
044fo|8/2k5/2b1P3/8/P1B2r2/1KP5/1P6/3R4 w - - 3 56|c4d5 c6a4 b3a3 a4d1|1276|skewer
046Rc|r4rk1/ppp2ppp/3p4/3q4/1P1b1P1n/3BB1RP/P4P1K/R2Q4 b - - 1 21|d4a1 d3h7 g8h7 d1d5|1252|discoveredAttack
04AXr|rn1qkbnr/ppp2ppp/8/8/2Bp2b1/1Q2PN2/PP3PPP/RNB1K2R b KQkq - 2 6|g4f3 c4f7 e8d7 b3e6|1233|mateIn2
04Az3|4r1k1/1p3pp1/p5r1/2P4p/4P3/P2PQNq1/8/R3RK2 w - - 2 32|e3f2 g3h3 f1e2 g6g2 e2e3 g2f2|1208|clearance pin
04G9v|8/p1r3pk/8/3R4/2pp4/3r1P2/P1R1K1PP/8 w - - 4 36|c2c4 d3e3 e2d2 c7c4|1255|intermezzo
000lC|3r3r/pQNk1ppp/1qnb1n2/1B6/8/8/PPP3PP/3R1R1K w - - 5 19|d1d6 d7d6 b7b6 a7b6|1304|hangingPiece
003S3|r4k1r/pNqnppb1/6pn/2p3Np/7P/2P2Q2/PP3PP1/R1B1K2R b KQ - 2 15|a8b8 g5e6 f8g8 e6c7|1319|pin
004JD|3r4/R7/2p5/p1P2p2/1p4k1/nP6/P2KNP2/8 w - - 3 41|d2e3 a3c2|1306|mateIn1
004mT|5Q2/8/1b1kp1p1/5p2/3p4/5qPK/7P/8 b - - 1 51|d6c6 f8a8 c6d6 a8f3|1354|skewer
00761|3r2k1/1b3pbR/p2P2P1/3p2N1/2p5/2P2N2/PP6/2K5 b - - 0 28|f7g6 h7g7 g8g7 g5e6 g7g8 e6d8|1343|attraction exposedKing fork sacrifice
009FP|r1b1k1nr/ppp2pbp/3ppqp1/8/2BnP3/N2P2QP/PPP2PP1/R1B1K2R b KQkq - 4 9|e6e5 c1g5 f6g5 g3g5|1313|trappedPiece
00BCa|1r6/p2kp1P1/3p4/2pP4/2P2B2/pN6/5PK1/8 b - - 1 41|a3a2 b3c5 d6c5 f4b8 a2a1q g7g8q|1372|promotion
00PHg|R7/P4p2/5k1p/q5n1/5R2/7P/5PK1/8 b - - 2 46|f6e5 a8e8 e5f4 a7a8q a5a8 e8a8|1354|clearance promotion
00Pr6|r1b2rk1/p4ppp/2p5/6q1/2p3P1/3P1Q1P/PPP5/1K2RR2 b - - 0 17|c4d3 f3f7 f8f7 e1e8 f7f8 f1f8|1394|mateIn3 sacrifice
00YbZ|b6k/8/6p1/4q2p/1Q3r1P/P1N3R1/1PP3PK/8 w - - 3 35|b4b6 f4h4 h2g1 e5e1|1380|mateIn2 pin
00ZWf|r1b2bnr/ppQp3p/2n2q1k/6pP/2B1P3/3P4/PPP2PP1/RNB1K2R w KQ - 1 11|c2c3 f8d6 c7d6 f6d6|1397|trappedPiece
00aDl|r5k1/1p3p2/2p1ppp1/3p4/2nP4/1QB2B1P/rPP2PP1/qNKR3R w - - 3 22|f3e2 a1b1 c1b1 a2a1|1359|attraction mateIn2 sacrifice
00dnp|8/Q7/7r/8/6K1/1r2k1p1/6P1/8 b - - 2 64|e3e2 a7a2 e2e3 a2b3|1347|fork
00fXd|8/Q5b1/p2kp3/1p2qpN1/1P6/P7/4nPP1/5K2 b - - 5 46|d6d5 a7c5|1346|mateIn1
00i6P|1r2R2k/3P2p1/p4q1p/8/2P5/5P2/P4P1P/6K1 b - - 1 34|f6f8 e8f8 b8f8 c4c5 f8d8 c5c6|1327|quietMove
00jCD|r4r1k/ppp1b1pp/3qQn2/6B1/8/2N5/PPP2PPP/R4RK1 w - - 3 14|e6b3 f6g4 g2g3 e7g5|1331|discoveredAttack
00jPH|1k1r3r/1b1p1p2/p3p3/1p2Pn2/3n2Np/P1Q5/1P3PPP/1B2NRK1 w - - 2 26|b1f5 d4e2 g1h1 e2c3|1367|fork
00kZF|r3r3/1p1n2pk/2p1pq1p/2P5/1p2R3/P2Q1N1P/5PP1/R5K1 b - - 1 24|f6a1 e4e1 h7h8 e1a1|1325|discoveredAttack
00m6L|8/8/k6p/p4p1P/p1p1pP2/K1P1P3/1P6/8 w - - 1 49|a3a4 a6b6 a4a3 b6b5 a3a2 b5a4|1353|zugzwang
00noA|8/1b4p1/p3p1Pr/1p1p4/3N4/2PB4/PP3k1r/1K3R2 b - - 20 41|f2e3 f1f3 e3d2 d4b3 d2e1 f3f1|1367|mateIn3
00pVS|r1b1kbnN/ppp3pp/3p4/8/8/2NP4/PPP4P/R2QKBq1 b Qq - 3 15|c8h3 d1h5 g7g6 h5h3|1320|fork
00rx9|3k2q1/pp3pN1/2b5/2pp2Q1/6n1/3P1N2/PbP2PPP/5K2 b - - 3 26|b2f6 g7e6 d8e7 g5g8|1371|discoveredAttack
00uDH|2r5/3k1p2/5Pp1/PP1pP1P1/1K1B3P/5p2/8/8 w - - 1 45|d4c5 c8c5 b4c5 f3f2|1302|sacrifice
00voi|1r6/2r2p1R/7R/4pPk1/2B2n2/1P3P1P/P4K2/8 b - - 0 43|c7c4 h3h4 g5f5 h7f7|1399|mateIn2
00wft|3r2k1/pp3pp1/7p/b7/2b3Q1/P2qPN1P/3N1PP1/3RK2R w K - 0 30|f3e5 a5d2 d1d2 d3d2|1390|mateIn2
011J1|4R3/5ppk/7p/2p2q2/1n6/2Br2P1/5P1P/1Q4K1 w - - 0 35|c3b4 d3g3 f2g3 f5b1|1366|discoveredAttack
0155R|4r1k1/pp2qp2/3p2pB/2nP4/P1P5/2P2R2/5QPP/4rRK1 w - - 7 24|f3f7 e1f1 g1f1 e7f7 f2f7 g8f7|1376|intermezzo
019Qi|3k4/p1pp3p/1p3K2/8/5P2/8/8/8 b - - 4 44|d8e8 f6g7 h7h5 f4f5 h5h4 f5f6|1326|quietMove
01CKc|2rq1rk1/1b3ppp/p2pp3/bp1n4/3PQ1N1/PP1B4/1BP2PPP/R4RK1 b - - 3 17|d8h4 g4f6 d5f6 e4h4|1351|discoveredAttack
01CxB|4k3/R5R1/5pKp/1Pp3r1/8/6P1/4p2P/8 w - - 3 53|g6f6 g5g7 f6g7 e2e1q|1370|promotion
01DhL|1r4k1/2q3p1/p3R2p/b2p4/1rpP3N/6P1/1PQ1RPP1/6K1 b - - 0 31|b4b2 e6e8 b8e8 e2e8 g8f7 c2g6|1377|mateIn3
01EMd|r6k/4q1pp/1n1pBp2/2p1nP2/1p2R2Q/1P5P/r5P1/2B1R1K1 b - - 6 31|b6d7 h4h7 h8h7 e4h4|1350|attraction mateIn2 sacrifice
01Gqt|4Q3/6bk/6pp/pp6/8/3qBP1P/PP6/K1R5 w - - 0 37|a2a3 d3a3 a1b1 a3b2|1393|mateIn2 pin
01Jpm|3R4/8/p5pp/2B5/5b1P/P3p3/8/3K1k2 w - - 2 46|d8f8 e3e2 d1c2 e2e1q f8f4 f1g2|1398|deflection promotion
01JzG|8/2k5/8/1r2p2R/6p1/3K4/1p4PP/1N6 w - - 0 41|h5g5 e5e4 d3c2 b5g5|1352|discoveredAttack
01KFo|5rk1/ppq2ppp/3bp3/3p1nP1/3P3P/2P1B3/PP2Q1P1/R4RK1 w - - 1 19|h4h5 d6h2 g1h1 f5g3 h1h2 g3e2|1338|discoveredAttack fork
01LGs|4rr2/ppp2q1k/3p2p1/2bP4/4RPP1/1RBQ4/P6P/7K b - - 0 32|e8e4 d3h3 h7g8 h3h8|1307|mateIn2
01N7F|6k1/Q7/6p1/2p4p/P6P/1P3qPK/2P5/8 w - - 1 46|a7c5 f3h1|1369|mateIn1
01PBg|5r2/2p2pbk/4p1p1/5n1p/1q3P1P/pP3Q2/P5P1/1BBR3K b - - 1 28|f5h4 f3h5 h7g8 h5h4|1348|pin
01VQD|r1b2rk1/ppp2p1p/6p1/1N1P2q1/1PPbBp2/6n1/1P2Q1PP/R1B2R1K w - - 5 18|h2g3 g5h6 e2h5 h6h5|1330|mateIn2
01X6J|r1b1qknQ/6p1/6P1/p2p1pR1/3N1P2/1P2p3/P1P4P/4R2K w - - 0 32|d4f5 e8e4 h1g1 c8f5|1372|intermezzo
01eLD|8/p5qk/1pP5/5Q1p/8/P5P1/6KP/3r4 b - - 7 53|h7h8 f5h5 h8g8 h5d1|1323|fork
01m5k|4r1k1/pp2rp1p/5Rp1/1q6/8/1P4Q1/P4PPP/5RK1 w - - 1 22|a2a4 b5f1 g1f1 e7e1|1334|attraction mateIn2 sacrifice
01mgz|2rq1rk1/1b3ppp/p2p1Nn1/1p3N2/4P3/3Qp3/PPP3PP/R4R1K b - - 0 20|d8f6 f5h6 g7h6 f1f6|1393|discoveredAttack
01o3H|r4rk1/BRp2pp1/3b3p/8/2P2P2/6P1/P6P/3R2K1 w - - 1 23|c4c5 a8a7 b7a7 d6c5 g1f1 c5a7|1331|attraction capturingDefender fork
01qI9|1r6/1n4p1/1P1p1kp1/4p3/4P3/3K1P1P/5BP1/2R5 w - - 11 46|d3c4 b8c8 c4b5 c8c1|1362|skewer
022JP|1r3b2/8/4R3/2p3pp/3k1p2/P1N5/2K2PPP/8 b - - 1 43|f8g7 e6e4|1361|mateIn1
023E4|1r5N/1p1kR1bp/p7/2pN3B/2Pn1P2/8/b5PP/6K1 b - - 1 25|d7d6 h8f7 d6c6 e7c7|1380|mateIn2
0252h|r2qkb1r/p5pp/2p1p3/3p1n2/3P4/2P2Q1P/PP4P1/RNB2RK1 b kq - 3 16|f5h4 f3f7|1313|mateIn1
0257T|r2qnr1k/pppb2pp/2n2b1B/3NN3/8/P5QP/1PP1B1P1/R4RK1 b - - 0 18|f6e5 f1f8|1399|hangingPiece mateIn1
028B5|7r/kpQ2p2/r2R3p/4pb2/2N1q3/8/PP3P1P/K1R5 b - - 3 27|h8c8 d6a6 a7a6 c7a5|1357|attraction mateIn2 pin
028W0|1k6/1p4p1/1pp1p3/8/5q1p/Q4P2/PPP3r1/1K1R4 b - - 1 31|h4h3 d1d8 b8c7 a3e7|1383|mateIn2
028i6|r4rk1/p4ppp/b4b2/3q4/8/P3P2P/R1PNNPP1/3Q1RK1 w - - 2 18|d2b3 d5d1 f1d1 a6e2|1356|capturingDefender
02EcU|8/pb3R1p/1p4r1/4B1pk/4p3/1P2P1PP/P2r4/6K1 b - - 2 31|b7a6 f7h7 g6h6 g3g4 h5g6 h7g7|1351|mateIn3
02GOf|8/8/5kp1/1p3p2/p1p2P1p/P1P1KP1P/1P6/8 b - - 4 46|g6g5 f4g5 f6g5 f3f4 g5g6 e3d4|1335|attraction
02JVU|3k4/R7/8/1P2K1p1/1r2B3/2p3PP/8/8 w - - 2 45|a7b7 b4e4 e5e4 c3c2|1389|sacrifice
02Jb3|5k2/ppp3p1/3pR3/4b3/6Q1/3q2P1/P4PK1/8 w - - 0 37|g4h5 d3d5 g2g1 d5e6|1373|fork
02KwH|r5k1/4r1pR/3pNPP1/8/1pp1P3/p7/2P5/1K6 b - - 0 38|e7e6 f6f7 g8f8 h7h8 f8e7 h8a8|1399|skewer
02Lx4|4r3/p2k1ppp/bn6/3pr3/8/BP3P2/P2N1KPP/R3R3 w - - 2 22|a3b2 e5e2 e1e2 e8e2|1371|fork
02MlO|r1b5/1pp4p/p2p2pk/3Pr3/1PP5/4q1P1/PQ1N2P1/R4R1K w - - 1 23|d2f3 e5h5 f3h4 e3g3|1389|pin skewer
02NfB|5r2/1pQ3k1/3p3R/1P3pq1/Pn1P4/1r2P1P1/5PK1/8 b - - 1 42|f8f7 h6h7 g7h7 c7f7 g5g7 f7b3|1381|attraction deflection exposedKing fork
02XyH|r2q1rk1/pp2bppp/2b1pn2/4N3/3PN3/3B4/PP3PPP/R2QR1K1 b - - 3 13|d8d4 e4f6 e7f6 d3h7 g8h7 d1d4|1302|discoveredAttack
02YCM|4rrk1/2p2pbp/1p6/4PbNp/3q1P2/pP1P2NP/P2Q4/2KR3R w - - 0 23|g3f5 d4a1 c1c2 a1b2|1358|mateIn2
02YGv|1r3rk1/p7/2Q3pp/3p4/4q2P/8/2PR4/2K3R1 b - - 3 26|e4e3 c6g6 g8h8 g6g7|1391|mateIn2
02YTz|1k5b/pp2n1q1/n1pN4/4Pb2/5B2/1BN2Q2/PPP3P1/3rK3 w - - 0 21|e1d1 f5g4 d1c1 g4f3|1349|pin
02aU0|3R1rk1/1b3pp1/4pb1p/p1r5/Ppp2B2/1Q2PN2/1P3PPP/R5K1 b - - 0 23|c4b3 d8f8 g8f8 f4d6 f6e7 d6c5|1325|attraction fork
02gUK|7r/5p2/1ppBbk2/1P5r/P3P1n1/2N5/5PP1/1BRR2K1 w - - 1 33|g2g3 h5h1 g1g2 h8h2 g2f3 h2f2|1367|mateIn3
02jvs|6k1/1p2ppbp/3p4/p4p2/1q1P1B1P/4PN2/P4PP1/K1R5 b - - 3 26|a5a4 c1c8 g7f8 f4h6 b4c3 c8c3|1316|pin
02kCY|8/8/8/7p/p1b5/P5kP/2p3P1/2B3K1 b - - 7 46|g3h4 g1h2 c4f1 g2g3|1337|mateIn2
02mMy|r7/p1Bn1p1p/2p5/k2p2n1/PpbP4/2R2P2/3K2PP/1R6 b - - 1 31|a5a4 b1a1 c4a2 a1a2 a4b5 a2a5|1314|mateIn3
02tfs|8/3Q4/6p1/3p1kP1/3qpp1p/1P5P/P4PK1/8 b - - 5 43|f5e5 d7g7 e5f5 g7d4|1397|deflection skewer
02zuS|2r3rk/3R2pp/6b1/4B2P/2q1p1Q1/8/6PK/8 b - - 0 40|g6h5 e5g7 g8g7 g4g7|1330|mateIn2
030I0|5r2/4r1k1/3p1pbp/1Pp5/2P5/P2PqR1B/4P2p/1R2QK2 w - - 0 32|h3g2 e3g1|1321|mateIn1
031pC|r2qk2r/pppb1ppp/1b3n2/4B3/2Q5/2N5/PPP3PP/2KR1B1R b kq - 0 12|e8g8 e5f6 d8f6 d1d7|1343|capturingDefender
0339q|8/2pbb2p/8/2p1kpP1/2PpB3/1P1N1K2/r6P/2B5 b - - 3 37|e5d6 c1f4 d6e6 e4d5|1337|mateIn2
033Gi|7k/4b3/3p3p/1p2prpn/6R1/PP2BP1q/4QP1P/3R3K w - - 0 30|e2b5 h3f3 g4g2 f3d1|1377|fork
038W6|1r3rk1/pp1nqppp/4bn2/2p1N3/5PP1/P1N1Q2P/1P4B1/R4RK1 b - - 4 19|e6c4 e5c4 e7e3 c4e3|1366|hangingPiece
03DB8|6k1/4R3/2r2K1p/8/5P1N/3p4/P5P1/8 w - - 2 38|e7e6 c6e6 f6e6 d3d2 h4f5 d2d1q|1347|promotion
03HWw|2k4r/b1p5/2P2pp1/1p6/4P1p1/2Bp2Pr/PP3PK1/2R4R b - - 1 33|a7f2 h1h3 g4h3 g2f2|1392|intermezzo
03QUv|7r/3k1ppp/R3p3/3pP3/N4n2/1P6/P5PP/6K1 b - - 0 22|h8c8 a4b6 d7c7 b6c8|1381|fork
0068B|r1q3k1/4bppp/pp2pn2/4B3/8/2N2Q2/PPPR1PPP/6K1 b - - 0 18|f6d7 d2d7 c8d7 f3a8|1430|deflection
009BH|3r2k1/6p1/4Q3/4B3/1p3P2/4PKP1/3q4/8 b - - 17 51|g8h8 e6h6 h8g8 h6g7|1400|mateIn2 pin
009zS|r3r1k1/1p3p1p/p1p3p1/8/6bP/Q3b3/PP2B1P1/R3K2R w KQ - 2 20|g2g3 g4e2 e1e2 e3c5 e2f3 c5a3|1457|discoveredAttack exposedKing
00CWE|3r4/1p4p1/2pBkbBp/p1P5/3rp3/P7/1PK2P2/4R3 b - - 1 31|e6d5 g6f7|1496|mateIn1
00DkJ|3r1bnr/2p2ppp/2b5/R1k5/5P2/2N5/4N1PP/1R4K1 b - - 3 21|c5d6 b1d1 d6e7 a5e5 e7f6 d1d8|1480|deflection exposedKing
00GVf|2b2k2/6q1/pn4p1/1rp2p2/8/8/1P2Q1P1/1K2R2R b - - 3 32|c8d7 h1h8 g7h8 e2e7 f8g8 e7d8|1458|exposedKing sacrifice
00HXr|2k4r/Q1p2pp1/5n2/3rNq2/4p2p/6Pb/PPP1BP1P/R3R1K1 b - - 1 22|h4g3 a7a8|1465|mateIn1
00HoG|5r1k/5r2/2b2RQp/1p1p2p1/1q4P1/8/8/1B3R1K b - - 0 36|f7f6 g6h7|1465|mateIn1
00IPp|4Q3/6pk/p3p2p/5p2/1p1P2P1/4q2P/2B1n2B/7K w - - 0 35|g4f5 e3f3|1480|mateIn1
00JR7|r4rk1/pp2q1p1/2p1p2p/3nP1pP/3P2P1/2PQ1R2/PPB5/R5K1 b - - 1 23|f8f3 d3h7 g8f7 c2g6 f7f8 h7h8|1452|mateIn3
00KHR|8/6pk/1Q1p2n1/4p3/2P3P1/P2PP2P/1B4K1/4q3 w - - 1 35|g2f3 g6h4 f3e4 e1h1|1447|mateIn2
00Kbj|8/8/6p1/PR3p2/1P3k2/7P/r5P1/7K w - - 1 39|h3h4 f4g3 b5d5 a2a1 d5d1 a1d1|1421|mateIn3
00M1q|2r3k1/2r1q1p1/p3p1Q1/1p1p4/nP1P4/2P4R/P4PPP/2R3K1 b - - 0 30|e7f6 g6h7 g8f7 h3f3 f6f3 g2f3|1493|pin
00Mbv|2k2b1r/pp3ppp/1n6/BN2p1P1/2Q1Nn1P/8/PP3P2/2KR4 b - - 0 24|b6c4 d1d8|1463|mateIn1
00Myw|r1b3r1/2q2p1k/1n2p2n/p2pP1NP/P1pP1QP1/1pP5/1P3PB1/R3R1K1 b - - 4 26|h7h8 f4f6 g8g7 f6h6|1405|fork
00PUc|3r3k/pp4bp/3Bn1p1/7n/8/8/PP3P1K/R4RN1 w - - 1 27|a1d1 d8d6 d1d6 g7e5 h2h1 e5d6|1460|attraction exposedKing fork sacrifice
00Rmm|2rr2k1/5ppp/p7/1p1nP3/1B1P1PP1/PK5P/4R3/3R4 w - - 4 30|e2c2 c8c2 b3c2 d5e3 c2d3 e3d1|1415|attraction fork
00SCA|8/2Q5/2p2nk1/8/2r2K2/8/8/8 w - - 4 71|f4e5 c4e4 e5d6 f6e8 d6d7 e8c7|1430|fork
00Tll|5r1k/1pp3p1/7p/pP1N4/P3P3/2PP3P/3BnbPK/R7 w - - 2 27|d5c7 f2g3 h2h1 g3c7|1467|fork
00X0Q|6R1/8/8/8/1KP5/3r4/PP3kp1/8 w - - 3 52|c4c5 d3g3 g8g3 f2g3 c5c6 g2g1q|1443|promotion
00bJi|7k/1p2R3/p3N3/3p4/2n5/2P5/PPK4r/8 w - - 3 36|c2d3 h2d2|1427|mateIn1
00coU|6k1/R7/5K2/1r6/5r2/p4N2/8/5R2 w - - 3 50|f6e7 f4f7 e7d6 f7a7|1459|skewer
00g5H|2r3k1/p4pp1/1p5p/1Q6/8/5P2/qP4PP/3R2K1 b - - 3 30|a2c4 d1d8 c8d8 b5c4 d8d1 g1f2|1429|deflection
00isY|rnbqkb1r/ppp3pp/5n2/3P1p2/4pB2/2N5/PP3PPP/R2QKBNR b KQkq - 0 7|f8b4 d1a4 c7c6 a4b4|1463|fork
00j3i|5rk1/R5p1/5q1p/8/3p4/1P4Q1/P3rPPP/5RK1 w - - 2 38|g3g4 f6f2 f1f2 e2e1 f2f1 e1f1|1456|mateIn3 sacrifice
00ouE|2r5/2r3k1/1p2pp1p/p2pQ1p1/3P4/4P1P1/PPq2P1R/KR6 w - - 0 30|e5e6 c2b1 a1b1 c7c1|1403|attraction mateIn2 sacrifice
00rNc|1q5r/p3kpp1/2Q1p2p/3pP2P/2n3P1/2N2P2/PrP5/K3R1NR w - - 0 26|g1e2 b2a2 c3a2 b8b2|1463|clearance mateIn2 sacrifice
00yP0|2r1r1k1/7p/1q2pp1Q/p2p3R/3P4/2P4P/P4PP1/6K1 b - - 0 27|b6c7 h6f6 c7g7 h5g5 g7g5 f6g5|1472|pin
00ySR|2r1rk2/pp1R3p/1b4p1/6B1/4p2P/1B6/PP3PP1/6K1 b - - 0 31|c8c7 g5h6|1482|mateIn1
011o8|2r5/1p4bk/p2q2p1/3p1bQn/3B4/P1NP1N1P/1P6/K3R3 b - - 0 33|g7h6 e1e7 h7g8 g5h6|1479|deflection
017zX|5rqk/1p4p1/B1n3Qp/3p4/8/2P2P2/P6P/6RK b - - 0 29|f8f6 g6f6 g7f6 g1g8 h8g8 a6b7|1418|discoveredAttack
019cy|5b1r/1Q3p2/p3pk1p/1p1p2p1/3q4/1P3PPP/P5P1/2RK1B1R w - - 0 22|d1e2 d4b2 e2d3 b2c1|1401|fork
01Btz|2r1k2r/1p2bppp/1q1p4/p2Pp1P1/5n1P/1N3P2/PPPQ4/2KR1B1R w k - 0 17|a2a4 b6b3 f1b5 e8f8|1458|pin
01Dt6|3r2k1/1bqPn1pp/p3pp2/1pp3PQ/8/8/PPP4P/1K1R1R2 b - - 1 28|f6f5 h5e8 d8e8 d7e8q|1430|mateIn2 promotion
01EEp|5r1k/2p3p1/7p/p4N2/Pb1B1n2/3B1b2/1PP4P/R5K1 b - - 0 23|f4d3 d4g7 h8h7 g7f8 b4f8 c2d3|1420|fork
01RWL|8/1B1K4/p4k2/8/1P4p1/5p2/P7/8 w - - 0 46|b7a6 g4g3 b4b5 g3g2 b5b6 g2g1q|1481|promotion
01TRg|4k3/6R1/4B1K1/1r4p1/6P1/8/3b4/8 b - - 15 45|d2c3 e6d7 e8d8 d7b5 c3g7 g6g7|1489|fork
01X4v|r2q1rk1/pppb1pp1/2n4p/3nP3/8/B1P2N2/P3QPPP/R2R2K1 w - - 0 14|a3f8 d5c3 e2c2 c3d1|1404|fork
01aXE|b4rk1/p4p2/2q4p/2p5/2Pb2p1/PR3PP1/1PQ3KP/2B1R3 w - - 0 31|c2e4 g4f3 b3f3 c6e4 e1e4 a8e4|1405|pin
01cKS|k1r4r/3bbppp/1Qn1qn2/1N6/5B2/5N2/PPP2PPP/R4RK1 b - - 4 17|f6d5 b6a6 c6a7 a6a7|1473|mateIn2
01dGR|6k1/1p3p2/2p1bQP1/p3Pp2/2P5/1P6/3q1PK1/8 b - - 0 53|d2h6 g6f7 e6f7 f6h6|1442|discoveredAttack
01dKr|1Q1k3r/5p2/2r1p3/3pP2q/6p1/3B2P1/2P4n/5R1K b - - 2 35|c6c8 b8d6 d8e8 d3b5 c8c6 b5c6|1420|exposedKing mateIn3
01ehq|2kr3r/1bpp1ppp/1b4q1/p3Pn2/PpN5/1BpP1P2/1P1BQ1PP/R4R1K w - - 0 18|b2c3 f5g3 h2g3 g6h5|1437|mateIn2 sacrifice
01eqy|6r1/p1qk4/QbN5/3p1p2/8/4P1r1/P6P/1R2R1K1 w - - 0 32|h2g3 c7g3 g1f1 g3g2|1444|mateIn2
01gA2|2kr1nQ1/ppp2p2/2n1pq2/3p4/3P4/4P3/PPPN1PPP/R4RK1 w - - 5 15|c2c4 f8g6 g8h7 d8h8|1457|clearance quietMove
01gro|r3k2r/ppp4p/3qpQp1/5n2/4R3/2P1P2P/P4PP1/5RK1 b kq - 9 22|h8f8 e4e6 f5e7 e6d6 f8f6 d6f6|1451|fork
01hRk|3k3r/ppNb4/3B1p2/6pp/2B1P1n1/3P2K1/PPn3PP/7R w - - 0 19|h2h3 h5h4 g3f3 c2d4|1451|mateIn2
01iWy|r1b5/ppp3pp/3k4/4p2Q/1q5P/3B4/P2KR3/4R3 w - - 9 30|d2e3 b4f4|1444|mateIn1
01kWV|6r1/Rb4r1/pPp1p3/2Pp1pk1/3P3p/4P1P1/5K1P/6R1 b - - 1 33|h4g3 g1g3 g5f6 a7b7 g7b7 g3g8|1450|deflection
01q52|4r3/pp3ppk/7p/1qpQ3b/5B2/8/PPP2PP1/2K1R3 w - - 3 24|e1e8 b5f1 c1d2 f1d1 d2c3 d1d5|1456|skewer
01rGW|6B1/p2R4/5p1p/r5k1/4b3/6P1/P5PK/8 b - - 9 44|a5c5 d7g7 g5f5 g8h7 f5e6 h7e4|1425|deflection skewer
01riG|8/8/6kp/2R1PNp1/2P5/1P4K1/r7/4n3 w - - 5 35|e5e6 a2g2 g3h3 g5g4 h3h4 e1f3|1494|exposedKing mateIn3
01tjv|4rr1k/2p3pp/p2P4/1p3p2/1P4n1/1BP1qP1R/P4QP1/R5K1 w - - 0 25|f3g4 e3f2 g1f2 f5g4 f2g1 g4h3|1401|discoveredAttack intermezzo
01xVK|2b2rk1/3pbppp/3r4/q7/2p5/6P1/PPQ1PPBP/R1B1K2R w KQ - 2 16|c1d2 d6d2 c2d2 e7b4 d2b4 a5b4|1499|pin sacrifice
022HT|r3k2r/ppp1qppp/2np4/2b1p3/2P1P1b1/3P1N2/PP2BPPP/R1BQK2R b KQkq - 2 8|c6d4 f3d4 c5d4 e2g4|1451|discoveredAttack
0265C|6k1/2p1r3/1p1p2p1/p2P1bN1/P1P3PQ/4q2P/5R1K/8 b - - 0 40|f5d3 f2f8 g8f8 h4h8|1454|attraction mateIn2 sacrifice
02CX1|6k1/p3b1p1/1p6/7R/2P5/KP4B1/P3rPPP/8 w - - 1 29|a3a4 e2a2 a4b5 a2a5 b5c6 a5h5|1452|skewer
02DwR|k7/P7/1K6/1N6/8/4p1p1/3n4/8 b - - 1 59|d2c4 b6a6 e3e2 b5c7|1460|mateIn2
02E3j|1k5r/1p1Q4/pP1p4/P1pP3p/3qP3/2N3p1/2P5/R2KR3 w - - 3 35|d1c1 d4c3 d7d6 b8a8 e1d1 c3a1|1459|fork
02FSn|r2qk2r/1pp3p1/p1nbbn1p/3p1p2/3P4/PQN1PN1P/1PPB1P2/R3KB1R w KQkq - 0 13|b3b7 c6a5 b7a8 d8a8|1440|trappedPiece
02HG7|5rr1/pk2q2p/2p1p3/4Qn2/1P6/8/P4PPP/2R2RK1 b - - 0 30|g8g2 g1g2 f5h4 g2h1|1432|hangingPiece
02MOC|r2q2k1/ppp3pp/8/1BQN1r2/8/8/PP1P1P1P/n1B3K1 b - - 0 19|d8d5 b5c4 d5c4 c5c4|1463|pin
02McK|r1b4k/2qnNpbp/pp3np1/3p2B1/B1pP4/2P5/PP1N1PPP/R3Q1K1 w - - 0 17|e7d5 f6d5 e1e8 d7f8|1446|hangingPiece
02SNn|4r3/7k/6pp/2P2b2/1p1Q4/1P3p1P/P5P1/4rBK1 w - - 0 37|g2f3 f5h3 g1h2 h3f1|1493|pin
02Wga|5r1k/2r3p1/pp1N3p/2p4n/5p2/1B3P1P/PPP4B/R5K1 w - - 2 28|d6e4 c5c4 b3a4 b6b5 a4b5 a6b5|1428|trappedPiece
02YDP|1r4k1/q4pp1/2Q5/1BK1p1B1/1PP5/6P1/5P2/8 w - - 1 47|c5d5 a7d4|1472|mateIn1
02Yfe|2r5/1p4pp/p3p1k1/n1N5/P7/4P3/1P2K1PP/2R5 w - - 7 26|e2d2 c8c5 c1c5 a5b3 d2c3 b3c5|1457|attraction fork sacrifice
02cv1|r1q1kb1r/5pp1/3p3p/3Ppb2/2N4P/1nP2N2/1P2QPP1/R1B1K2R w KQkq - 3 20|c4b6 a8a1 e2b5 f5d7|1493|hangingPiece pin
02dIS|rn2kb1r/ppp2p1p/4pp2/8/2qP2P1/7P/PPP2PB1/R1BQK2R w KQkq - 0 13|g2b7 c4b4 c2c3 b4b7|1405|fork
02fzY|7r/6RP/2p5/8/2k4K/1p6/5P2/8 w - - 0 50|h4h5 b3b2 g7b7 h8h7 b7h7 b2b1q|1419|deflection promotion
02nXf|2r1k2r/1p1Nppb1/1q3n1p/p2p2p1/6P1/1P2P2P/PBQP1P2/2R1KB1R b Kk - 0 15|c8c2 d7b6 c2c1 b2c1|1444|hangingPiece
02o7A|3q2k1/1p4pp/p1p5/3pN1p1/1P1Pn1P1/4P2P/7B/5RK1 b - - 0 31|d8b6 f1f8 g8f8 e5d7 f8e7 d7b6|1481|attraction fork sacrifice
02uJi|2k2n2/1p4r1/p2p3p/2pPp3/2PnR3/2N5/PP2N1PP/6K1 w - - 0 25|e4h4 d4f3 g1h1 f3h4|1478|pin
02vbv|r2qk2r/1Np3p1/4p2p/3pn3/P3n3/2P5/1P3RPP/R1BQ2K1 b kq - 0 16|e4f2 d1h5 e5f7 b7d8|1440|fork pin
02xCt|2R5/8/p7/3n3R/4p2P/1k6/r1p2P2/2K5 w - - 4 51|h5d5 a2a1 c1d2 a1d1 d2e3 d1d5|1434|exposedKing skewer
033xz|rn2k2r/pp2qppp/2p2n2/2b2p2/2BP4/5N2/PPPK1PPP/R1BQ3R w kq - 3 10|d4c5 f6e4 d2e1 e4c3|1458|discoveredAttack
036O1|r4rk1/p1p1b1p1/2pq1n2/3p3p/3P4/2P5/PPN1QPPP/R1B2RK1 w - - 0 16|c1g5 f6g4 g2g3 e7g5|1481|discoveredAttack
038q1|8/8/3k4/p1b1p2p/P1R3pP/2P5/6K1/8 w - - 4 45|g2g3 d6d5 c4g4 h5g4|1435|trappedPiece
039ga|r2q2rk/4p2Q/3p1bpB/p7/1P6/2N2P2/1PP3P1/2KR3R b - - 0 23|h8h7 h6f8 f6h4 h1h4|1464|discoveredAttack mateIn2
039lE|r5rk/p4b1p/1pnR4/2n3q1/4pN1p/4P3/PPQ1BPPP/2R4K b - - 5 28|c6b4 c2c3 g5g7 c3b4|1445|fork
001cr|8/3B2pp/p5k1/2p3P1/1p1p1K2/8/1P6/8 b - - 0 38|c5c4 d7e8|1559|mateIn1
002KJ|r3kb1r/ppq2ppp/4pn2/2Ppn3/1P4bP/2P2N2/P3BPP1/RNBQ1RK1 b kq - 2 10|f8e7 f3e5 c7e5 e2g4|1575|discoveredAttack
004Ud|r1bqk2r/p3Bppp/3p4/1ppn4/4P3/4Q3/PPP2PPP/2KR1B1R b kq - 0 11|d5e7 f1b5 c8d7 d1d6 d7b5 d6d8|1526|interference
00AFG|r4rk1/2q2ppp/p3bp2/2P2N1Q/Ppp5/8/1PP2PPP/R2R2K1 b - - 6 21|c7c5 f5h6 g7h6 h5c5|1560|discoveredAttack
00BM8|r4rk1/pp2bppp/2ppnn2/8/N1P1P3/q1P4P/P2N2PB/R2Q1R1K b - - 0 16|a8d8 d2b1 a3a4 d1a4|1574|trappedPiece
00IUT|1r2r1k1/ppp1q1pp/4b3/4P3/1Q1p1P2/8/P5PP/R1BR2K1 w - - 6 19|d1d4 c7c5 b4a3 c5d4 a3e7 e8e7|1510|fork
00Nf5|r1bq1rk1/pp2bppp/2pp1n2/8/5P2/5N2/PBPPB1PP/RN1Q1RK1 w - - 5 11|b1c3 d8b6 g1h1 b6b2 a1b1 b2a3|1581|fork
00QnO|1k1r1r2/pp4p1/6q1/2Qp4/5bP1/2P4p/PPN3NP/R4R1K w - - 0 30|g2f4 g6e4 h1g1 f8f4|1538|fork intermezzo
00SU7|2rqr1k1/B2b1ppp/5n2/8/3Q4/3B4/P1P2PPP/R3R1K1 w - - 3 22|d4h4 e8e1 a1e1 d8a5 e1a1 a5a7|1584|fork
00UyQ|4r1k1/p1p2pp1/1p5p/2Q1P3/5r1q/5R2/P3B1PP/R5K1 w - - 0 22|c5c7 f4f3 g2f3 h4d4 g1g2 d4a1|1559|clearance fork
00X2j|8/5KP1/R1k5/8/2pp4/8/8/6r1 b - - 1 50|c6c5 a6g6 g1g6 f7g6 d4d3 g7g8q|1514|promotion
00gyK|5rk1/5pp1/3p3p/4p1N1/8/PR6/1p3PPP/6K1 w - - 0 33|g5e4 f8c8 g2g3 c8c1|1578|quietMove
00huW|8/3k4/p6p/1p2Q1pP/3P2b1/1PP2qP1/P3p3/1K2R3 w - - 3 44|d4d5 f3d3 b1b2 d3d2 b2a3 d2e1|1529|fork
00ieR|6k1/1p3p1p/4p1p1/1P1pP3/P7/4r3/7P/1R4K1 b - - 0 33|e3e5 a4a5 d5d4 a5a6 e5b5 b1b5|1595|quietMove
00l7Y|r1b2q2/p3p1bk/2p3p1/3pn2p/8/2NB3P/PPPBQ1P1/5RK1 b - - 1 17|f8d8 e2h5 h7g8 d3g6 e5g6 h5g6|1578|deflection pin
00oQO|5rk1/1p4pp/p7/3R1N2/4rn2/6KP/PPR2PP1/8 w - - 1 34|d5d4 f4e2 c2e2 e4e2|1512|fork
00oXF|3r1rk1/1p3p1p/p1q1b1p1/4P2P/2p2P2/P5R1/2Q1B1P1/3R2K1 b - - 1 25|e6f5 c2f5 d8d1 e2d1|1597|pin
00tgU|r4rk1/pbpp2p1/1pn3Qp/3N4/3q1N2/3B4/PP3PPP/5RK1 b - - 5 20|c6e5 d5e7 g8h8 g6h7|1524|mateIn2
00uKb|6k1/p4rp1/8/2p1Bq1p/2P1b3/2P3QP/P5P1/4R1K1 w - - 0 30|g1h2 h5h4 g3h4 f5e5|1550|deflection
00wUm|5rk1/pR1Q1ppp/4N3/3p1n2/8/7P/q1r2PP1/4R1K1 b - - 0 28|c2f2 d7f7 f8f7 b7b8 f7f8 b8f8|1510|mateIn3 sacrifice
00y2j|3r4/1pB3kp/2b1Pp2/1pN2RpK/1P6/7P/6r1/8 w - - 0 34|c7d8 c6e8|1562|mateIn1
00ymq|Q7/4ppbk/6pp/5q2/4n3/4PNBP/Pr3PP1/3R2K1 w - - 2 31|a2a4 e4g3 f2g3 f5c2|1575|clearance
01243|r7/pp1Qp1B1/8/3kb3/4q3/8/PP3PP1/5K2 b - - 4 34|e5d6 d7b7 d5e6 b7e4|1556|deflection fork skewer
012wC|r2q1rk1/pbpn1p2/1p1bpn1Q/8/8/1B1P1NN1/PPP2PPP/R3K2R b KQ - 0 12|f6h7 g3h5 d8f6 h5f6|1543|quietMove
0156a|2k4r/ppp1q1p1/3b2p1/3Q4/1P2NPn1/P1P3N1/6P1/R1B2RKr w - - 5 21|g3h1 h8h1 g1h1 e7h4 h1g1 h4h2|1556|attraction mateIn3 sacrifice
01CQ7|1n3r1k/p5pp/8/7Q/4P3/2NP4/PPPB2qP/R2KRr2 w - - 3 21|d2e3 f1e1 d1e1 f8f1|1520|attraction mateIn2
01Qdr|6k1/pp4p1/7p/1PPp4/P2b2rq/5rN1/6PP/3QR2K w - - 0 30|d1f3 h4h2 h1h2 g4h4|1583|attraction mateIn2 sacrifice
01VR8|3r4/5p2/1k2p3/pp1BPp1p/5P1P/1P2K1P1/P2R4/8 b - - 2 32|d8d5 d2d5 e6d5 e3d4 b6c6 a2a3|1548|zugzwang
01XlK|r3qr2/2pn2bk/p2p1P2/1p4pp/3PN3/P2Q4/1PP2P2/2K4R b - - 0 22|g7h6 e4g5 h7h8 d3h7|1561|doubleCheck mateIn2
01YV3|1r3rk1/p3R2p/3p2pQ/3q4/3b4/3p4/PP3PPP/1RB4K b - - 3 22|f8f2 h6h7 g8f8 c1h6 d4g7 h7g7|1572|mateIn3
01hEk|4r2r/p1p2kp1/2p2p2/2Qb4/8/2B3Nq/PPP2R1P/R5K1 w - - 10 30|a1f1 h3g3 h2g3 h8h1|1529|clearance mateIn2 sacrifice
01i0G|6k1/8/p2b1q2/1p1p4/1P1P3p/P2Q2P1/5PK1/4R3 w - - 0 38|d3f3 h4h3 g2h3 f6f3|1503|deflection
01jhf|2kr2nr/ppp2ppp/3pb3/q3n3/7Q/PBNPB2P/1PP3P1/R4K1R b - - 2 15|e5d3 b3e6 f7e6 c2d3|1525|intermezzo
01kWj|1k6/1q6/1p3Q1p/2r1p1p1/6P1/8/5PPK/1R6 b - - 0 38|b7c6 b1b6 b8c7 b6c6|1533|fork
01lp3|r1b3Q1/p4R2/4p1p1/1p4kp/8/1KPB1n2/PP3q2/8 b - - 1 42|a7a6 g8g6 g5h4 f7f4 h4h3 g6h5|1519|deflection
01pkQ|8/R5pk/p1b4p/4pp2/7P/1B4P1/PP1r1P2/5K2 w - - 4 34|a7a6 c6b5 f1e1 d2e2 e1d1 b5a6|1588|fork
01sqg|4rr1k/pp4pp/2p1Bn2/2b1pP1q/8/2NP1R2/PPPB2QP/4K3 b - - 6 20|f6d5 f3h3 c5f2 e1f2 h5h3 g2h3|1543|trappedPiece
01u7X|3r2k1/4qp2/4r1pp/1p6/pP5P/4bRP1/P1B1Q1PK/5R2 w - - 1 30|h2h1 d8d2 e2b5 d2c2|1548|interference
021Dc|r2q1rk1/pbp2pbn/1p1pp1p1/n5P1/3BP3/P1NP3Q/BPP2PP1/R3K2R b KQ - 2 14|h7g5 h3h8 g7h8 h1h8|1562|mateIn2 sacrifice
022ib|2kr4/2p2pp1/8/1R2PP1p/6n1/8/4Q1PP/3q2BK w - - 1 28|e2b2 d1g1 h1g1 d8d1|1574|attraction mateIn2 sacrifice
029M7|1k1r4/ppp2pb1/4b2p/5qp1/1P3p2/3r1N2/1P3QPP/R1B1R1K1 b - - 2 22|d3d1 f2a7 b8c8 a7a8 c8d7 e1d1|1509|interference
02AXB|8/2pr2k1/4N1p1/1p5p/8/2P1Q1K1/2q3PP/8 b - - 10 41|g7h8 e3h6 h8g8 h6f8 g8h7 e6g5|1558|exposedKing mateIn3
02Bcd|5rk1/p4pp1/4p1p1/3p4/7Q/1NP1P3/PP1K1Pqn/R4R2 w - - 0 25|h4g3 h2f1 a1f1 g2f1|1514|fork
02CG7|r1b1k2r/1pp2p2/p3pnp1/4n1Bp/8/P1N5/1P2BPPP/R3K2R b KQkq - 3 18|f6d5 c3d5 e6d5 g5f6 h8g8 f6e5|1582|fork
02Dnf|rnbq1rk1/p3b1pp/4pP2/1Pp3B1/8/2p2N2/PP3PPP/R2QKB1R b KQ - 0 11|c3b2 f6e7 d8d1 a1d1|1575|fork
02Fwp|2b5/p4p1k/3q1Pp1/2p5/3p1p1P/1R3P2/PQ4P1/6K1 w - - 0 48|b3b8 d4d3 b8c8 d3d2 b2b3 d2d1q|1581|promotion sacrifice
02GG8|4r3/K1B4R/2kP2p1/P7/8/r5P1/7P/8 w - - 3 41|a5a6 a3a6 a7a6 e8a8|1590|attraction mateIn2 sacrifice
02GVg|5r2/8/1p3qkp/2n5/1PP3P1/4Q2P/8/4R1K1 b - - 0 36|c5d7 e3d3 g6g7 d3d7|1586|fork
02HYo|2rr2k1/pp3ppp/2n5/3p4/QP6/P3P3/1q2NPPP/2R2RK1 w - - 1 20|e2d4 c6d4 c1c8 d4e2 g1h1 d8c8|1574|intermezzo sacrifice
02LXB|1br1r1k1/p1qb1ppp/5n2/1p1p4/1P1P3n/2NQPN1P/3BBPP1/2R2RK1 w - - 2 20|c3d5 h4f3 g2f3 c7h2|1555|mateIn2
02MvQ|2kr3r/pppn1ppp/8/8/3PN1n1/5N1q/PPP1Bb2/R1BQR1K1 w - - 0 20|e4f2 h3g3 g1f1 g3f2|1557|mateIn2
02Pu3|5r2/3R4/6k1/1p6/p1pB3P/3n2K1/5P2/8 b - - 3 43|f8f7 h4h5 g6h5 d7f7|1599|deflection
02WmY|r2qk2r/1p3pbp/p1npbnp1/3Np3/4P3/2NB4/PPP2PPP/R1BQK2R b KQkq - 3 11|f6d5 e4d5 e6d5 c3d5 d8a5 d5c3|1501|fork
02XhI|2kr3r/1pp2p2/2qp2p1/1N6/PP6/8/2P2QnP/R5K1 b - - 2 23|h8h2 b5a7 c8b8 a7c6 b7c6 g1h2|1545|fork
02btz|r6k/1pq3pp/p1n5/4Np1b/7Q/1B6/PP3PPP/3R2K1 b - - 0 23|h5d1 e5g6|1581|mateIn1 pin
02cha|1r4k1/1p4p1/2rBp2p/1p2P3/4QPPn/4P3/3q4/R4RK1 w - - 0 31|d6b8 c6c2 e4c2 d2c2|1593|quietMove
02dUE|2k1r2r/ppq2p2/2pb4/2p2P1p/4P2P/1PQ1RpP1/P1P2P2/R1B3K1 w - - 0 23|e3f3 d6e5 c3e1 e5a1|1590|skewer
02dgL|r1bq1r1k/p2n3p/2p1B1pQ/3p2B1/4p3/2P5/P1P4P/R3K2R b KQ - 0 20|d8a5 h6f8 d7f8 g5f6|1521|mateIn2 sacrifice
02gM8|4k1r1/8/p7/2pP2b1/P5p1/7p/2BNr1PP/R4R1K w - - 0 34|f1e1 h3g2 h1g1 g5e3|1535|mateIn2
02lbK|2k5/5p2/Q1p1p1p1/2P5/1r6/1P2q3/K1R5/8 b - - 0 41|c8d8 a6a5 d8e7 a5b4|1594|fork
02ljf|2kr2n1/pppnqp2/3p2p1/4P2r/3BNP1p/3P1Q1P/P1P3B1/R5K1 b - - 2 16|d6e5 e4d6 c7d6 f3b7|1526|discoveredAttack mateIn2 sacrifice
02nYL|r2qk2r/1p2bp1p/p1n1b3/3pPpp1/3P4/PQN2N2/1P3PPP/R1B2RK1 w kq - 0 13|b3b7 c6a5 b7a8 d8a8|1559|trappedPiece
02o0C|1r1q1rk1/5pp1/p2bpn1p/3p4/8/P1N1BQ1P/1PP1RPP1/1R4K1 b - - 5 19|d6a3 b2a3 b8b1 c3b1|1562|hangingPiece
02obx|rnbqk2r/p1p1ppbp/1p1p1np1/8/3P1B2/2P1PN2/PP1N1PPP/R2QKB1R b KQkq - 1 6|c8a6 f1a6 b8a6 d1a4 d8d7 a4a6|1579|fork
02qOC|3r1rk1/4bpp1/p3pn1p/8/1p1B1N2/3R2Q1/PPq2PPP/R5K1 b - - 1 20|e7c5 d4f6 c5f2 g3f2 c2f2 g1f2|1520|pin
02z15|r6k/qb3Q1p/p4p2/2p5/1P6/2P2N2/P4PrP/R3R1K1 w - - 0 21|g1g2 b7f3 g2f3 a7f7|1544|discoveredAttack
02zWb|r6r/ppp3pp/2b2k2/5pN1/5P2/4R3/PPP4P/2K1R3 b - - 7 23|a8e8 e3e6 e8e6 e1e6|1592|mateIn2
033TG|2kr4/1rp1Q3/5p1p/4bN2/2b1p1P1/4P2P/1q3P2/R1R3K1 b - - 5 36|b2e2 a1a8 b7b8 a8b8 c8b8 e7d8|1585|attraction
036WH|6k1/p4ppp/2p5/2Qp4/PP1P4/4r1qP/4r1P1/R5RK w - - 3 28|c5c6 g3h3 g2h3 e3h3|1517|mateIn2 sacrifice
037GX|5Q2/7p/6p1/7k/6P1/P3q2P/1P5K/3q4 b - - 0 48|h5h4 f8f6 e3g5 f6f2|1574|mateIn2
037lM|r4r1k/5p1p/2p2b1N/P7/4P3/2n5/6RP/6RK b - - 0 33|c3e4 g2g8 f8g8 h6f7|1583|deflection mateIn2 sacrifice
03AWC|2r1r1k1/1b3p1p/p2q1Bp1/3P2P1/1p2p1R1/3B3Q/PPP4P/1K6 b - - 1 23|e4d3 h3h7 g8h7 g4h4 h7g8 h4h8|1522|attraction mateIn3 sacrifice
03BHm|r2q1rk1/pp3ppp/2p1b3/2R5/2P5/3P3P/P1P2PP1/R1BQ2K1 w - - 1 15|d1f3 d8d4 a1b1 d4c5|1544|fork
03COV|r4rk1/p2b1ppp/3bp3/3pq3/2pN4/P1P1B1P1/1P1Q1P1P/R4RK1 b - - 0 20|h7h6 e3f4 e5f6 f4d6|1553|skewer
03L37|r4rn1/2pbq1k1/p1n1pN1p/1p1pP1Q1/3P2P1/2N5/PPP2P2/R3KB1R b KQ - 0 17|h6g5 h1h7 g7g6 f1d3|1544|mateIn2
03Mqr|1r1q1rk1/p2bbpp1/2pppn1p/8/3NP2B/2N3R1/PPP2PPP/R2Q2K1 b - - 5 13|f6e4 h4e7 d8e7 c3e4|1559|intermezzo
03Myn|4r1k1/5pp1/p2p3p/2bN4/2p1PP2/P6K/1P1Q2R1/5q2 b - - 7 45|e8e4 d5f6 g8f8 f6e4 f1f3 e4g3|1541|pin
03TIU|8/3q1pkp/p5p1/2rP1B2/4R3/6P1/3Q3P/6K1 b - - 0 45|d7f5 d2d4 g7h6 e4h4|1522|fork
03URI|3n2rk/pp4p1/3qp1Qp/5r2/2p3N1/1P5P/PB3PP1/5RK1 b - - 5 30|f5g5 g6h6|1572|mateIn1 pin
03WTw|r3kb1r/ppq2pp1/2p1pn2/6N1/1P2Q3/P7/2PP1PPP/R1B1K2R w KQkq - 1 14|e4f3 c7e5 f3e3 e5a1|1556|fork pin
0017R|r2qk2r/pp2ppbp/1n1p2p1/3Pn3/2P5/2NBBP1P/PP3P2/R2QK2R b KQkq - 0 12|e5c4 d3c4 b6c4 d1a4 d8d7 a4c4|1652|fork
006pe|r4r2/2q1NN2/4bQpk/2n4p/pp5P/8/1PP2PP1/2KR3R b - - 0 28|e6f7 e7f5 h6h7 f6g7|1612|mateIn2 pin
00DII|2rr2k1/p5p1/1p5p/2pP1p1P/2q5/P4QR1/5PP1/4R1K1 b - - 3 31|c4d5 e1e8 g8f7 f3d5 d8d5 e8c8|1637|intermezzo
00J1t|r1qr3k/pp3pB1/1np1pb2/8/3P3P/2N2PR1/PP1Q2P1/2KR4 b - - 0 22|f6g7 d2g5 d8g8 g5h5 g7h6 h5h6|1692|exposedKing mateIn3
00LNH|1k2r3/pp2r2p/2pqbpp1/3n4/2BP1p2/5N1P/PPQB1PP1/1K1RR3 w - - 2 22|c4b3 e6f5 c2f5 g6f5|1663|pin
00NHK|r1b2rk1/1p2b1p1/pqn1p1P1/3pP3/1P1P4/P1N1P3/6P1/R2QK2R b KQ - 0 17|c6e5 h1h8 g8h8 d1h5 h8g8 h5h7|1675|attraction fork mateIn3 sacrifice
00Qqp|6k1/8/p3P1p1/8/8/2P3PP/1r5r/R3RK2 w - - 0 46|e6e7 h2h1|1673|mateIn1
00Uwn|3r1rk1/p1p2pbp/1p4p1/7n/4P3/1P2BP1q/P1B3QP/3R1R1K b - - 6 23|h3h4 e3g5 h5g3 g2g3|1655|fork
00WqT|r4r2/1ppb1p2/p2p2pk/5P2/4P3/2PBB1R1/PKP2P1q/8 b - - 4 26|h6h5 d3e2 h5h4 e3g5|1655|mateIn2
00ZEc|1r3bk1/5p2/3P1qRP/r1n1p3/ppB5/P2Q1P2/1PP5/1K6 b - - 0 35|g8h7 g6g7 h7h6 d3h7|1691|doubleCheck mateIn2
00aG8|1r3k2/p4ppp/2rN4/8/P2P4/8/2P2PPP/3Q2K1 w - - 3 23|d6f5 c6b6 g1f1 b6b1 d1b1 b8b1|1637|pin quietMove
00bnu|2r2rk1/2QR1p1p/p3p1p1/1p4q1/5P2/P1N5/BPP3bP/2K4R w - - 1 20|c7c8 g5f4 c1b1 f8c8|1636|intermezzo
00eWz|4r1k1/p5bp/1q4p1/2pPrp2/1pP2N2/6PP/P4QB1/1R3RK1 w - - 2 25|f4e6 e5e6 d5e6 g7d4|1613|clearance pin sacrifice
00j1r|8/2rkb3/1p6/6P1/5q2/3R4/Q1P1K3/8 b - - 4 37|d7c6 a2d5|1627|mateIn1
00k2Z|5rk1/8/8/p1pR4/P1Pb4/1P1p2P1/6P1/1R3K2 w - - 3 38|f1e1 d4c3 e1d1 f8f1|1618|mateIn2
00mRr|8/2Q2kpp/1p1p2r1/1PnN4/2P1n3/6P1/1r3PK1/8 b - - 6 41|f7e6 c7e7 e6f5 d5e3|1686|mateIn2
00qk4|3r4/ppN1kppp/5n2/8/1n3Nb1/4P3/1B3PPP/R3KB1R w KQ - 0 18|a1c1 b4c2 c1c2 d8d1|1602|mateIn2 sacrifice
0158C|3r3k/1Qp3p1/p4q1p/8/3n4/5N2/PPP2PPP/2K1R3 w - - 1 23|f3d4 f6d4 a2a3 d4d2 c1b1 d2e1|1663|fork
015Di|r2k1bnr/p1pp1Bpp/1p3q2/4N1B1/3p4/2P5/PP2QPbP/RN2K2R b KQ - 2 10|f6g5 e5c6 g2c6 e2e8|1629|clearance mateIn2 sacrifice
016fz|8/8/3R4/1P3k2/2Bb2pK/8/7r/8 w - - 1 63|h4g3 d4e5|1688|mateIn1
019Oa|3q4/5kpp/p1p5/1p1n4/2p1Q1P1/P6P/1PPB4/1K6 w - - 0 33|e4h7 d5f6 h7f5 d8d2|1604|discoveredAttack
01BeL|8/5Q1R/pr5p/6p1/5p1k/q6P/2P2PPK/8 w - - 6 39|f7g7 a3g3 f2g3 f4g3 h2g1 b6b1|1680|mateIn3 sacrifice
01Gjl|rn2k2N/p1pn3p/8/3b2B1/3p4/N7/PP4PP/4R1K1 b - - 3 21|e8f8 g5h6 f8g8 e1e8 d7f8 e8f8|1651|exposedKing mateIn3
01QgQ|r1qk4/pp4Q1/2p1p3/4Pp1B/7P/6P1/P5K1/8 b - - 4 41|c6c5 g7f8 d8c7 f8d6|1698|mateIn2
01UyQ|4r3/3NP1kp/2p2Rp1/5p2/8/2rp3P/5PP1/4R1K1 w - - 2 34|f6f8 d3d2 e1d1 c3c1 g1h2 c1d1|1614|pin
01YlD|8/8/P6p/1N1b4/5k2/7K/3r4/R7 w - - 0 48|a6a7 d5e6 h3h4 d2h2|1626|mateIn2
01acW|2kr4/ppp4p/6p1/5p2/1bPrp3/1P1P3P/P1B1KPP1/3R3R w - - 0 19|d3e4 d4d2 d1d2 d8d2 e2f3 d2c2|1647|fork
01cmV|2rqr1k1/1b2bp1p/p3p1pQ/4P3/1p2N3/8/PPB2PPP/2R2RK1 b - - 2 22|c8c2 e4f6 e7f6 e5f6 d8f6 c1c2|1683|fork
01ctt|8/ppp1kpp1/3b3p/3pn2b/3P1B2/2P4P/PPBN1PP1/5K2 b - - 0 23|e5g6 f4d6 e7d6 g2g4 g6f4 g4h5|1662|trappedPiece
01iLZ|2r3k1/6pp/2b5/3R4/3P4/R3P1BP/5P1K/1r6 w - - 3 34|a3c3 b1h1 h2h1 c6d5 h1h2 c8c3|1637|attraction discoveredAttack
01iqw|r3kb1r/1p3pp1/p1p1b3/4p1Bp/4P3/2NQ1PP1/PPP2qBP/R6K b kq - 1 16|f7f6 g5e3 e6c4 e3f2 c4d3 c2d3|1693|trappedPiece
01rBE|r1bqr3/ppppk1pp/1b3n2/nP2p1NP/4P3/2PP4/P4PP1/RNBQK2R b KQ - 0 11|d7d5 c1a3 e7d7 g5f7 d8e7 a3e7|1612|trappedPiece
01zuf|3r1rk1/pb3p1p/1pn2Ppb/3pP1n1/7q/1P4N1/PB2N1PP/RB1Q1RK1 w - - 1 20|f1f4 g5h3 g2h3 h6f4 e2f4 h4f4|1633|discoveredAttack
021U1|r7/bp6/4kNQ1/1b2Pp1p/p2R1P1N/P1q2K2/6PP/7R w - - 5 31|f3f2 a7d4|1601|hangingPiece mateIn1
021Un|rn2r1k1/pp3p2/2pQ2bp/4P3/5Rq1/2PB4/PP4PP/R5K1 b - - 8 23|g4d7 d3g6 d7d6 g6f7 g8h8 e5d6|1669|fork intermezzo sacrifice
022Uz|8/p7/5kpp/b4p2/2R5/1B4P1/P2r1P1P/4K3 w - - 6 36|c4c5 d2d5 c5a5 d5a5|1637|discoveredAttack
029k3|r2q2k1/1p2b1pp/2pp4/p3p3/2P1P1b1/P1N2N2/QP4PP/5RK1 b - - 4 23|d8b6 c4c5 g8h8 c5b6|1678|discoveredAttack
02Am1|8/2P1R3/5k2/1B1p4/N2Ppn2/4K3/2r5/8 w - - 1 54|c7c8q f4g2|1692|mateIn1
02Cq3|r1k4r/pp1nQ1p1/5p2/1N3P1p/3P4/2P5/q5PP/4R2K b - - 3 25|a7a6 e7e8 h8e8 e1e8|1646|mateIn2 sacrifice
02H8O|8/p7/3Pk3/1p2P2q/2p5/6Q1/PP4PK/8 w - - 5 56|g3h3 h5h3 h2h3 b5b4 h3g4 c4c3|1666|quietMove
02Inh|3rkb1r/pb2pppp/5q2/3N4/8/3Q1P2/PPP3PP/2KR1B1R b k - 0 13|b7d5 d3b5 d5c6 d1d8 e8d8 b5b8|1645|attraction discoveredAttack
02MA3|1r4k1/p1p3p1/2p5/2Pp4/3P1N1q/3B1Prb/PP1R3Q/1R5K w - - 3 29|f4g2 h3g2 d2g2 g3h3 d3f5 h3h2|1659|pin
02PWu|5r1k/6p1/2p4p/p2p2q1/P2B1n2/1rP1RPQ1/6PP/3R2K1 w - - 0 34|e3e5 g5e5 d4e5 f4e2 g1f2 e2g3|1688|fork sacrifice
02Smp|2r2rk1/pb1nqpp1/1p5p/3p1B2/3Pn3/2N2N2/PPQ2PPP/2R2RK1 w - - 0 16|c3d5 b7d5 c2c8 f8c8 c1c8 d7f8|1635|hangingPiece
02fsg|6r1/1p1k3p/8/1p4p1/3b4/1P2N1B1/b1P3PP/4R1K1 b - - 5 22|a2b1 e1d1 d7e6 d1d4|1640|fork pin
02kQm|8/8/8/pp6/4k1p1/P1P3P1/1P3K2/8 w - - 2 53|f2e2 a5a4 b2b3 a4b3|1636|quietMove zugzwang
02n4I|r5k1/pp1bqrpp/5p1B/3Q4/8/4PP2/P5RP/R3K3 b Q - 0 25|d7c6 g2g7 g8h8 d5f7 e7f7 g7f7|1620|deflection
02nli|r2q2rk/pp1n1pnp/2p5/3pP3/3P1Q1N/8/PPP2PPP/R4RK1 b - - 2 18|f7f5 h4g6 h7g6 f4h6|1626|mateIn2 sacrifice
02wTR|2r3k1/2qp1ppp/8/p3P1P1/1p1QP2P/8/PPr5/1K1R3R w - - 2 24|d4d7 c2c1 d1c1 c7d7 c1c8 d7c8|1668|deflection
02x7w|2kr4/ppp2pr1/4pp2/2n5/2PqB3/P4Q2/5PPP/R2R2K1 b - - 4 20|d4e4 d1d8 c8d8 f3f6 d8e8 f6g7|1660|attraction fork
033eV|r5kr/2p3b1/1p2Q2p/p2p4/8/2P2PP1/PPK1bqP1/R6R b - - 1 26|g8h7 h1h6 g7h6 e6f7 h6g7 a1h1|1680|mateIn3 sacrifice
0346V|8/4kp1p/4p2P/2Pb2P1/3K4/8/8/8 b - - 2 38|f7f5 g5g6 h7g6 h6h7 e7f6 h7h8q|1675|promotion
036Ga|7r/1p2Rpk1/pP1p2p1/P2P4/2rP4/2p5/2P5/2K2R2 b - - 3 38|c4d4 e7f7 g7h6 f1h1 h6g5 h1h8|1646|skewer
036i1|4B3/8/1p5p/2pk1bp1/PP1p1p2/2P2P1P/3K2P1/8 b - - 0 40|d5c4 e8f7 f5e6 f7e6|1634|mateIn2
036pl|2r4r/3b1k2/2p2b2/1p1q2p1/1P1PN3/P1QBPpP1/1B5P/2R3K1 w - - 3 41|e4f6 f3f2 g1f2 h8h2|1608|attraction deflection
037nc|8/5p2/p3r1kp/1p4p1/2p5/2P2KP1/PP1R1P1P/8 w - - 6 34|d2e2 g5g4 f3g4 e6e2|1633|deflection
03ELV|r3r3/pp3pbk/2p3pB/3b4/8/2qB2QP/P1P3P1/3R1R1K b - - 0 22|g7h6 d3g6 f7g6 g3c3|1659|discoveredAttack
03G75|8/p3p1k1/1p1p2r1/5Qb1/1P6/2P1P1Pp/P2BKR1P/q7 b - - 0 33|a1a2 f5f8 g7h7 f2f7 a2f7 f8f7|1671|exposedKing
03Ooe|6k1/p5pp/1bp1r3/8/2pP3P/5QK1/PP4P1/8 w - - 2 29|d4d5 e6e3 f3e3 b6e3|1607|pin
03P5r|8/5Pk1/p2q4/1p2pQ1P/2p5/7K/1P3P2/8 w - - 0 48|f5g6 d6g6 h5g6 b5b4 f7f8q g7f8|1617|quietMove
03RRS|5rk1/p4ppp/2N2n2/2p5/3q1P2/1P1B1Q1P/2P3P1/7K b - - 1 24|d4c3 d3h7 g8h7 f3c3|1697|discoveredAttack
03Sxg|8/8/4p2p/2R1P2P/3pK1P1/2pP4/1b1k4/8 w - - 2 58|e4d4 c3c2 d4e4 b2c3 c5c6 c2c1q|1697|clearance discoveredAttack promotion
03TE2|r4br1/pp1kp3/2p1N2n/3n4/7q/5Q2/P4PP1/3RRK2 b - - 1 30|h6g4 d1d5 c6d5 f3d5 d7e8 e6c7|1629|mateIn3
03TUS|r4rk1/p1R2Npp/1p2p3/4P3/6Pb/3R3P/qP2QP2/6K1 b - - 0 27|f8f7 c7f7 g8f7 e2f3|1630|attraction
03VxU|7Q/pp3k2/8/3pn1p1/3P4/6PK/PP2q2P/8 w - - 2 27|d4e5 g5g4 h3h4 e2h2 h4g4 h2h8|1645|deflection skewer
03XeV|r6r/2pqkp2/3p1pnp/p1bPp3/4P3/2P2QP1/NPKRNP1P/7R w - - 2 20|h1b1 d7a4 b2b3 a4a2 b1b2 a2a3|1607|fork
03Zkn|8/r3P3/3P1kp1/5p1p/1p3N1P/5P2/6P1/6K1 b - - 0 45|a7a8 f4d5 f6e6 d5c7 e6d6 c7a8|1665|fork
03etK|r4r2/pR6/3p4/2b3Bp/NkB1P1bP/1P4p1/P5P1/n6K b - - 0 26|b4a3 g5c1 a3a2 a4c3|1692|mateIn2
03jHI|6k1/5ppp/1q2p3/2Q1b2b/P3P3/3P4/P1RBP2P/1r2K2R w K - 1 24|e1f2 e5d4 c5d4 b6d4 d2e3 d4f6|1689|fork xRayAttack
03lc6|2r2rk1/p3p2p/1pq3pP/8/1P3P2/2bPQP2/2R1P1K1/4R3 b - - 0 30|c6d7 c2c3 c8c3 e3e5 f8f6 e5c3|1623|attraction sacrifice
03oNr|q3k2r/2p1bpp1/1p1p4/p6b/4P3/P1PP3P/5P2/R1BQ1RK1 w k - 0 20|d1d2 h5f3 d2e3 h8h3 e3f3 h3f3|1635|discoveredAttack
03w1K|3r4/1bk5/p1pNp1pp/4Pp2/8/6P1/PPP4P/5RK1 w - f6 0 26|e5f6 c7d6 f1d1 d6c7|1610|hangingPiece
03wxG|5rk1/p4ppp/2p5/1p3b2/5P2/2P3P1/P2r1q1P/RNQ1R2K w - - 8 25|c1d2 f5e4 e1e4 f2f1|1685|mateIn2 sacrifice
03xhx|2k1q1rr/p1p1n3/1p2p2b/P2bN1np/1P1P1p2/2P2P2/3N1BPP/1R1QRBK1 w - - 1 24|a5b6 g5h3 g1h1 h3f2|1666|deflection pin
0421L|r7/p7/bp2NQpk/2p5/3p4/3P4/PPP1K2P/q7 b - - 0 39|a1c1 f6h4|1619|mateIn1
042G3|6rk/5prp/p4Q2/1p1bP1q1/5R2/3B4/2P3PP/6RK w - - 3 29|f4h4 d5g2 g1g2 g5g2|1640|mateIn2
043DK|R1b2rk1/2P2pbp/3Q2p1/1q6/1P2PP2/8/2P2KPP/4R3 w - - 1 25|d6d8 b5b6 f2g3 f8d8 c7d8q b6d8|1646|xRayAttack
04779|r1b2rk1/pp3pp1/1qn1pn1p/1N1p4/3P1B2/8/PPP1BPPP/R2Q1RK1 b - - 3 12|a7a6 f4c7 b6b5 e2b5|1621|trappedPiece
047t6|2bR4/6pk/1p5p/r2nBp2/8/p2B3P/5PP1/6K1 b - - 5 36|a5c5 d8c8 d5e7 c8c5|1662|pin
048Ua|4rrk1/pp3ppp/5q2/2bp4/8/2PQ4/PP1NRPPP/R5K1 w - - 2 16|a1e1 c5f2 e2f2 e8e1|1661|deflection fork
006om|1r3k2/5p1p/2p1pp2/P2n4/2r1N3/P4PK1/2R2P1P/2R5 b - - 9 29|c4a4 e4c5 a4a5 c5d7 f8g7 d7b8|1783|fork
00HqY|8/6p1/8/6k1/4P3/5KpP/8/8 b - - 3 46|g5h4 f3g2 h4g5 g2g3|1772|zugzwang
00IUW|8/Q1p1r1kp/5pp1/3P3r/4P3/2N2bPq/PPP2R1P/5RK1 w - - 3 23|a7e3 h3g3 h2g3 h5h1|1708|clearance mateIn2 sacrifice
00Kia|5r1k/4n1pp/1p6/pP5Q/P2pB2K/6P1/2P4P/4q3 b - - 4 37|g7g6 h5e5 h8g8 e4d5 e7d5 e5e1|1717|discoveredAttack fork
00TRo|5q1k/2r3p1/1p2p2b/3p2NQ/3P4/1p6/5R2/6K1 b - - 1 38|f8b4 h5e8 b4f8 f2f8|1724|mateIn2
00Ueq|r1b2rk1/pp4b1/n1pqp1Q1/4p3/2P2PP1/P2B4/1P6/R1B1K2R b KQ - 1 19|f8f6 h1h8 g8h8 g6h7|1778|attraction mateIn2 pin sacrifice
00VIe|8/8/8/P6p/8/2RnkN2/r7/3K4 w - - 1 60|f3e1 a2d2|1722|mateIn1
00Wyh|2r5/8/8/pNp1r2p/3kNppP/1P1P4/2R2K2/8 b - - 2 42|d4d3 c2d2 d3e4 b5d6|1713|mateIn2 sacrifice
00XXM|3r1br1/Qpqk1p2/p1p1p2p/3nP3/8/2P1NP1N/PP6/1K1R3R b - - 3 25|f8e7 c3c4 b7b6 a7c7 d7c7 c4d5|1713|pin
00ZDZ|8/pp4k1/2p3p1/3nRr2/3P1Pp1/2P3K1/PP6/5R2 w - - 3 36|g3g4 f5e5 d4e5 d5e3 g4f3 e3f1|1702|fork
00gym|r2qkb1r/pp2pppp/3p1nb1/4n3/4P1PN/2PB3P/PP3P2/RNBQK2R b KQkq - 0 11|g6e4 d3e4 f6e4 d1a4 e5c6 a4e4|1761|fork
00hxr|r4rk1/pp3ppp/4p3/3pB1qB/Q1p5/2PbP3/PP1N1P1P/R3K2R w KQ - 0 15|e5g7 g5h5 a4d1 h5d1 a1d1 g8g7|1720|hangingPiece
00jgd|5Q2/8/8/8/pn6/k6r/8/2K5 w - - 2 83|f8d6 h3c3 c1d2 c3d3 d6d3 b4d3|1794|exposedKing fork
00lA1|r3k2r/ppp3Np/3p2pB/2b1p3/2B1P3/2NP3q/PPP2P2/R2R2K1 b - - 3 17|e8d8 h6g5 d8d7 c4e6 h3e6 g7e6|1756|fork
00lIV|r2qr1k1/pb2bppp/2p2n2/3pN1B1/2P5/4P3/PPQ2PPP/3RKB1R w K - 3 13|f1e2 e7b4 e1f1 e8e5|1712|discoveredAttack
00oGl|4rbk1/ppq2rpp/2p2n2/8/8/1Q2B1N1/PPP2PPP/R3R1K1 w - - 5 18|e3a7 e8e1 a1e1 c7a5 e1e2 a5a7|1723|fork
00rAM|3rr1k1/1p3pq1/p1n1b2p/2b3p1/Q7/P2BPNB1/1P3PPP/R2R2K1 w - - 0 20|b2b4 d8d3 d1d3 g7a1|1741|deflection
00rw0|r2q3k/5Pb1/2n3Bp/3p2pP/pp1P2Q1/6B1/1PP5/6K1 b - - 0 39|g7d4 g4d4 c6d4 g3e5 d8f6 e5f6|1767|exposedKing fork mateIn3 sacrifice
00ueM|2kr4/2pR4/2P1K1P1/8/8/p3n3/8/8 b - - 1 49|a3a2 d7d8 c8d8 g6g7 a2a1q g7g8q|1704|mateIn3 promotion
0128O|r4rk1/1q1p2pp/p1b1p3/2p1Q3/8/1B6/PPP2PPP/3RR1K1 b - - 0 21|c6g2 d1d7 b7d7 b3e6 g8h8 e6d7|1766|attraction fork sacrifice
017Bw|r3k2r/1p3ppp/p4n2/3PpbB1/1n6/2N5/PP2PPPP/R2K1B1R b kq - 4 12|f6d5 e2e4 d5c3 b2c3|1743|fork
0191t|6k1/1p3r2/p1p1p3/4Pqpp/3P4/1P4QP/P4PP1/4R1K1 w - - 0 33|e1e3 h5h4 g3f3 f5b1 g1h2 f7f3|1792|discoveredAttack
01Amq|4r1k1/4Pp2/pQ3b1p/6pP/2p5/P4P2/5BPK/3q4 b - - 2 31|d1a4 b6f6 c4c3 f2d4 a4d4 f6d4|1720|hangingPiece
01FmQ|3r2k1/2B3pp/1Q2Pp2/2b5/P3n3/5N2/2q2PPP/5RK1 w - - 4 32|e6e7 c2f2 f1f2 d8d1 f3e1 d1e1|1718|mateIn3 pin sacrifice
01MpA|6k1/5p1p/1r3p2/8/3P4/6P1/p4P1P/RrR1N1K1 w - - 3 31|e1d3 b1a1 c1a1 b6b1 g1g2 b1a1|1730|attraction clearance
01RxX|3r3r/2k2ppp/p1n1p3/8/PpR5/3P4/1P2NPPP/4R1K1 b - - 2 21|d8d3 e1c1 d3d6 e2d4 d6d4 c4d4|1755|pin quietMove
01Sr1|1r4k1/6pp/4p3/QBR2p2/3q4/B3nP1P/P5P1/6K1 w - - 0 35|a5a7 e3g4 g1h1 d4d1 b5f1 d1f1|1707|discoveredAttack mateIn3
01Uzs|rnbqk2r/ppp2ppp/3bpn2/8/4P3/1BN5/PPPP2PP/R1BQK1NR b KQkq - 0 6|f6e4 c3e4 d8h4 e4f2|1783|hangingPiece
01h56|r3n3/2q1b1kp/3p2p1/2n2N2/2B1P3/8/1Pp2B2/1NKR3R b - - 1 29|g7h8 h1h7 h8h7 d1h1 e7h4 h1h4|1745|attraction mateIn3 sacrifice
01hL1|3qr1k1/1b3pp1/p2p1b2/1p6/1P2PBQ1/P1pP1P2/B5PP/4R1K1 w - - 0 21|g4g3 f6h4 g3g4 h4e1|1795|skewer
01lcr|2r3k1/5p1p/4pnpP/Bb1p4/p2P3Q/q2BPP2/1rPK2P1/3R3R w - - 5 25|h4f6 a3d3 d2e1 d3e3|1701|deflection mateIn2 pin
01mLC|7k/p1q4p/5Pp1/1ppb4/3n1PQ1/2KP4/PP6/2R4R w - - 0 27|h1e1 c7a5 b2b4 a5b4|1772|mateIn2
01mvq|4r1k1/pp3ppp/1q4b1/1Nb3B1/2Q5/2P4P/PP3PP1/R5K1 w - - 1 24|g5h4 e8e4 b5d4 e4h4|1721|interference
01qBb|4rk2/1p2n3/1N2b3/pN2b1pB/P1P1pp2/8/1P3PP1/3RK3 b - - 3 34|e6f7 b6d7 f8g7 h5f7|1761|fork
01vf9|8/1pp2Rpk/3p3p/1q1Pb3/4P3/3P4/5Q1P/1r3B1K b - - 1 32|e5f6 f2f6 b1f1 f6f1|1714|pin
01wIv|3r4/p5R1/8/2p2p1k/2K1rB2/2P2bR1/PP3P2/8 w - - 3 40|c4b3 f3d1 b3a3 e4a4|1702|mateIn2
01xkD|r3r3/2R2pkp/4p1p1/pR4P1/5P2/B1b5/P6P/5K2 b - - 4 28|a8c8 c7c3 c8c3 a3b2 g7f8 b2c3|1739|attraction pin sacrifice
020eU|r2qk2r/pbppnppp/8/2b1p3/8/2PB3N/2PP1PPP/R1BQK2R b KQkq - 0 9|e8g8 d3h7 g8h7 d1h5 h7g8 h3g5|1710|attraction sacrifice
02A3t|2q2bk1/4Q2p/p5p1/1p3pB1/8/5N1P/PP3PP1/6K1 w - - 1 30|e7a7 f8c5 a7c5 c8c5|1798|trappedPiece
02BBW|2kB3r/ppp2ppp/6q1/2b1p3/3nN3/3P3b/PPP1BPP1/R2Q1RK1 w - - 0 14|e4g3 d4e2 d1e2 g6g3 e2f3 g3f3|1723|pin
02D70|1r4k1/pr2bpp1/2p3b1/3n2B1/N1B5/P4P2/KP5P/R5R1 w - - 5 24|g5e7 b7b2 a4b2 d5c3|1788|mateIn2 sacrifice
02ICM|4k3/8/8/4N3/1pPP4/pK5P/3n2P1/8 w - - 2 51|b3c2 b4b3 c2d2 a3a2 d2c3 a2a1q|1776|promotion sacrifice
02IwQ|r1q2r1k/pppb2p1/2nb1n1p/4ppN1/4P3/1QP3P1/PP1N1PBP/R1B2RK1 w - - 2 13|g5f7 f8f7 b3f7 d7e6 f7f6 g7f6|1765|sacrifice
02JQH|rn1b1rk1/6p1/3p4/2pPpp1Q/Np1q3P/1P1B4/P4P2/1K1R2R1 b - - 3 23|d4h4 g1g7 g8g7 d1g1 h4g5 g1g5|1797|attraction sacrifice
02Jjx|2r3k1/p4p2/1p2p2P/6QP/2r1P3/2q5/P7/1K1R3R b - - 2 29|g8f8 d1d8 c8d8 g5d8|1713|mateIn2
02LtX|r3k2r/ppQ1n1p1/1p1R4/6p1/8/P3qP1b/BPP4P/5R1K b kq - 2 22|h3f1 c7d7 e8f8 d7d8 a8d8 d6d8|1715|exposedKing mateIn3 sacrifice
02Nig|3Q4/1p6/2p3p1/5r2/p1P2k2/4b3/PP6/7K w - - 7 42|d8b8 f4f3 b8h2 f5h5 h2h5 g6h5|1736|pin
02Q9P|2k4r/pp2Rpp1/2p4q/3p4/1P1NbP2/2P3Q1/P6P/6K1 b - - 7 34|h6h5 f4f5 h5h2 g3h2|1755|quietMove
02Uju|8/1pp2pk1/p4Np1/4P1K1/1Pr5/r1P4R/8/8 b - - 5 41|a3c3 h3h7 g7f8 h7h8 f8e7 h8e8|1788|mateIn3
02V2j|3r2k1/pp1PRpp1/2p2nq1/8/3Q4/6Np/PPP3PP/6K1 w - - 1 25|d4f6 g6f6 e7e8 g8h7|1733|hangingPiece
02ZFk|3Q1k2/8/8/2P5/1n5P/5q2/5P2/6K1 b - - 2 51|f8g7 d8d4 g7f7 d4b4|1788|fork
02a72|1R6/6Q1/2p5/7p/1P4nq/3P3P/2Pk1rP1/5RK1 w - - 1 35|b8e8 f2f1 g1f1 h4f2|1704|attraction mateIn2
02kn2|rnbqk2r/pp3pp1/3bpn1p/1B1pN3/3Q1B2/4P3/PPP2PPP/RN2K2R b KQkq - 2 8|c8d7 e5d7 b8d7 f4d6|1771|discoveredAttack
02oHh|r6k/ppp2p1P/3p4/6R1/5r2/8/PPP5/2K4R b - - 1 25|f4f2 h1g1 a7a5 g5g8 h8h7 g8a8|1742|exposedKing quietMove
02pdf|r1b3k1/pp5p/2p3r1/3p4/2Pb1q1P/3P1R2/PP2Q1B1/R4K2 b - - 2 26|f4h4 e2e8 g8g7 e8f8|1777|mateIn2
02viV|r4rk1/1p3ppp/p1n1b3/2NpP3/3P4/P1qB3P/5PP1/2RQ1RK1 b - - 6 18|c3d4 c5e6 f7e6 c1c6 d4d3 d1d3|1772|discoveredAttack
02xIH|8/Q4pkp/1p2p1p1/8/2B1n3/2P2NP1/Pq3PKP/8 w - - 2 25|c4e6 b2f2 g2h3 f2f3 a7f7 f3f7|1706|deflection
030Dh|8/7p/8/P1b3k1/6p1/1PN2pK1/8/8 b - - 3 43|h7h5 c3e4 g5f5 e4c5 h5h4 g3f2|1747|fork
034pK|3R4/1q3p1k/p1b1r1pp/5Q2/1P3P2/5B2/P5PP/6K1 w - - 0 30|f3c6 b7b6 f5c5 b6d8|1758|fork
0376X|r4rk1/p1pR1pb1/2p2p1p/2q1pQ2/4P3/2N5/PPP2PPP/R5K1 w - - 8 15|d7c7 c5b6 c7d7 b6b2 a1d1 b2c3|1706|fork
037Iw|3r2r1/1kpq1p1B/pp2b3/4P3/8/2B5/nPP2QPP/2KRR3 w - - 0 22|c1b1 d7d1 e1d1 d8d1|1745|mateIn2
038wV|8/pkp4p/1p6/8/5nP1/4R2P/P2r4/2R3K1 w - - 2 26|h3h4 f4e2 e3e2 d2e2|1775|fork
03C7W|6k1/5pp1/5b1p/2R5/P7/2pK1P1P/3r4/1R6 w - - 2 31|d3e3 f6d4 e3e4 d4c5|1712|fork
03DWu|4Q3/8/5r1p/P4kp1/8/3r3P/5K2/8 b - - 2 44|f6e6 e8b5 f5e4 b5c4 d3d4 c4e6|1768|fork
03FGq|3rr1k1/5ppp/p2q1n2/8/1N6/1P1R1QP1/Pb3P1P/3R2K1 b - - 0 25|d6e7 b4c6 e7e1 d1e1|1741|fork
03FqH|2r2rk1/3p3p/4p1pP/1p1b1q2/3R3Q/6B1/1P3PP1/4R1K1 b - - 1 26|g6g5 d4g4 f8f6 g4g5|1722|pin
03HYt|3k4/3r4/6R1/4R2p/1p2P2P/pP1bPK2/r4NP1/8 w - - 0 42|e5h5 d3e2 f3g3 e2h5|1785|skewer
03KYx|r1bq1r2/p4ppk/1p3b2/n2P2N1/7P/P7/1B3PP1/R2QK2R b KQ - 1 16|f6g5 h4g5 h7g8 d1h5|1700|discoveredAttack
03OJW|r2q3r/pbpn1k2/1p2pb1B/4n3/4NQp1/3B4/PPP2PPP/R3R1K1 b - - 3 16|e5g6 e4g5 f7g8 d3g6|1755|deflection discoveredAttack pin
03P5a|r1b5/1p1k1R1p/p7/5N2/1B6/3B1q2/PP5P/1K6 b - - 0 32|d7d8 b4a5 b7b6 a5b6 d8e8 f5d6|1797|exposedKing mateIn3
03ZZq|7r/1p4k1/p3qp1p/4n1p1/3N2P1/8/PP5Q/K1R5 b - - 0 35|e6d7 c1c7 d7c7 d4e6 g7g6 e6c7|1747|attraction fork pin sacrifice
03cqT|8/p6p/6k1/4bN2/6P1/1r5K/6P1/5R2 w - - 0 44|h3h4 e5f6 g4g5 f6g5 h4g4 h7h5|1722|mateIn3
03eJc|3r2k1/p4rb1/5q2/3p1ppQ/1Pp1p2p/P1P1P2P/5PPB/1RR3K1 b - - 1 33|g7h8 h2e5 f6e5 h5g5 h8g7 g5d8|1701|deflection exposedKing fork sacrifice
03fUR|2r3k1/p2pqpp1/1p6/2r5/5Q2/P2P3R/1P4PP/5R1K b - - 0 27|c5g5 f4h4 f7f6 h4h8 g8f7 h8c8|1704|skewer
03lYP|2r2k1r/pp1Q1ppp/2n3q1/1B6/8/8/PP3PPP/4R1K1 b - - 3 19|c8d8 d7d8 c6d8 e1e8|1713|mateIn2 sacrifice
03ojQ|8/2k5/2p4P/1p1b4/5r2/2K3Q1/P1P2P2/2b5 w - - 3 43|h6h7 b5b4 c3d3 d5c4|1791|mateIn2
03x8Z|8/3R4/1R4p1/2k2p2/7P/1P1P2K1/1PPb2P1/5r2 w - - 7 36|b6g6 d2f4 g3h3 f1h1|1744|mateIn2
043eX|2b5/p2rk1Qp/1p1p4/2pP4/2P2p1q/1P1P4/PB4B1/6K1 b - - 10 40|e7d8 b2f6 d8c7 g7d7 c8d7 f6h4|1759|exposedKing fork
048EW|2r1k2r/pp3p2/1q6/3p4/2pb4/2P3p1/PPQ2PP1/RN3RK1 w k - 0 21|c3d4 h8h1 g1h1 b6h6 h1g1 h6h2|1727|attraction mateIn3 sacrifice
04E5q|r4R1k/p3q1pp/1p6/3pB3/3Pb3/2P3Q1/P5PP/5RK1 b - - 0 27|a8f8 g3g7 e7g7 f1f8|1795|mateIn2 pin sacrifice
00008|r6k/pp2r2p/4Rp1Q/3p4/8/1N1P2R1/PqP2bPP/7K b - - 0 24|f2g3 e6e7 b2b1 b3c1 b1c1 h6c1|1866|hangingPiece
003wQ|2r2rk1/6pp/3Q1q2/8/3N1B2/6P1/PP1K3P/R4b2 w - - 0 24|a1f1 f6d6 f4d6 f8f1|1895|discoveredAttack pin
006fF|r1b4r/pp1k2pp/2nb2q1/1B1p2B1/3p3Q/8/PPP2PPP/3RR1K1 b - - 5 17|h7h6 h4g4 d7c7 g5d8 h8d8 g4g6|1819|discoveredAttack exposedKing
007en|rn3rk1/4pp1p/3p2pB/2q4P/3bP1b1/Pp2Q3/1P2B3/1K1R2NR w - - 0 20|e3d4 c5c2 b1a1 a8a3 b2a3 c2a2|1862|mateIn3 sacrifice
0095W|8/pp1r2kp/q2P1ppb/4p3/2N1P3/1Q5P/PPR2PP1/6K1 w - - 3 32|c4e5 f6e5 c2c7 a6d6|1877|hangingPiece
009XT|rn1qk2r/pp3ppp/3bp1b1/3p4/3Pn2N/3BB3/PPP2PPP/RN1Q1RK1 w kq - 4 10|h4g6 d6h2 g1h1 h7g6|1896|intermezzo
00IYg|r1b2r2/pp2npp1/1qn1p1k1/3pP1N1/3P3P/P7/1P1Q1PP1/RN2K2R b KQ - 0 13|f7f6 h4h5 g6h6 g5e6 h6h7 e6f8|1880|discoveredAttack
00Nay|r2q1r2/ppp2pk1/3p1n2/4p1p1/2B1P3/2NP2Q1/PPP5/2K4R b - - 0 19|g7g6 g3h3 f8h8 h3f5 g6g7 f5g5|1810|deflection quietMove
00Rue|r2qkb1r/pp1nppp1/2p2n1p/3p1b2/3P4/BP2PN2/P1P2PPP/RN1QKB1R w KQkq - 2 7|c2c4 f5b1 a1b1 d8a5 b3b4 a5a3|1828|fork
00Se9|5rk1/pp1n2r1/3p2N1/2pQ4/2P5/4P1P1/qP2KPP1/7R b - - 1 24|g7f7 g6e7 g8g7 d5g5|1838|mateIn2 pin
00bqJ|r7/1pp4k/p2p3p/3Ppq2/2P2bb1/1N2R3/PP1Q4/1K1N2R1 w - - 8 27|d2c2 f5c2 b1c2 g4d1 g1d1 f4e3|1837|attraction
00dqP|r1b2rk1/5p1p/p3pP2/1p1p4/5q1n/1P5P/P1P1QPB1/1K1R2R1 b - - 2 21|f4f6 g2d5 h4g6 d5a8|1839|discoveredAttack
00e7H|8/7p/p1p4k/1p1p4/3Qpq2/2P2NpP/PP4K1/8 w - - 0 44|f3d2 c6c5 d4c5 f4d2|1805|deflection
00rqm|2r2r1k/3b3n/p6q/1p1nN3/7P/3P2Q1/PPP2P2/1K4RR b - - 0 30|d7f5 g3g8 f8g8 e5f7|1850|mateIn2 sacrifice
00umX|2k3rr/ppp2p2/3b1p2/2pP1q1p/2P2B2/2N2B1b/PP1Q1PP1/R3R1K1 w - - 4 19|f4d6 f5f3 e1e8 c8d7|1800|pin
00yzf|3rk3/3N2R1/4P1pr/3pP3/2p5/6p1/PP6/2K5 b - - 3 29|g3g2 d7f6 e8f8 g7f7|1832|mateIn2
00zdb|2rqr1k1/pb3p2/1p4pp/n2p4/P1pRnN2/2P2N1P/BPQ2PP1/3R2K1 b - - 2 20|c8c5 d4e4 d5e4 d1d8|1864|discoveredAttack
013Kj|2r2rk1/pp2qp2/4p3/3p2P1/3P4/P1N4Q/1PP5/1R4K1 b - - 0 30|e7g5 g1h1 g5g6 b1g1 g8g7 g1g6|1839|clearance pin
015Vc|q4r1k/5pbp/2Np1np1/3P2B1/pQb5/5B2/P4PPP/4R1K1 b - - 1 23|c4d5 g5f6 d5c6 f6g7 h8g7 b4c3|1858|attraction
016rF|r4qk1/pppb2p1/1bnp1R2/6N1/8/2NQ2B1/PP4PP/7K b - - 0 19|f8f6 d3h7 g8f8 h7h8 f8e7 c3d5|1803|mateIn3
01G4i|6r1/1pp2rpk/p4nR1/3qpP1P/8/2P3Q1/PP3P1K/6R1 b - - 6 35|f6h5 g6h6 g7h6 g3g8|1838|discoveredAttack mateIn2
01IKl|k1r4r/2Qn1p1p/1p1Bpnp1/q7/2BP4/2P5/1PK2P1P/3R2R1 w - - 5 29|c7c8 h8c8 d1a1 c8c4 a1a5 b6a5|1814|hangingPiece
01M1X|4r3/4bpkp/3p2pN/4P1P1/1p2qn1P/5N2/1P1Q1P2/3R2K1 w - - 0 30|e5d6 e4f3 d2d4 f7f6|1891|hangingPiece
01Qia|1k4rr/pp3p2/b3p1q1/3p4/6R1/Q6P/PPP2PP1/4R1K1 b - - 4 27|g6c2 a3g3 e6e5 g4g8 h8g8 g3g8|1836|pin
01faz|3nrr1k/1ppR2p1/p6p/6NQ/2B2p1P/1P6/P1PK1PP1/q6R b - - 2 22|a1h1 h5h6 g7h6 d7h7|1837|mateIn2 sacrifice
01hf5|8/1p4kp/5Qp1/3pP2r/4qP2/8/P1rB1R2/6K1 b - - 2 34|g7h6 f6f8|1809|mateIn1
01t6f|r4rk1/2qb2pp/p2bp3/1p1nnN2/1P2Q3/P1P3N1/2B2PPP/R1B2RK1 b - - 0 21|d5c3 f5h6 g7h6 e4h7|1876|discoveredAttack mateIn2 sacrifice
01vxD|rn1q1r1k/pbN5/1pp1Qp1p/2Pp2p1/3Pn3/P7/1P2PPPP/R3KBNR w KQ - 1 17|c7a8 b7c8 e6c8 d8c8|1836|trappedPiece
022dV|r2q1rk1/ppp2ppp/5b2/4N3/1n1P2Q1/2N5/PP4PP/R1B2RK1 w - - 7 15|c3e4 d8d4 g1h1 f6e5|1866|fork
027TT|4r1k1/bb2rpp1/p2Pq2p/1p6/3P4/1P4P1/P1NQRP1P/4R1K1 b - - 0 24|e6e2 e1e2 e7e2 d6d7 e2d2 d7e8q|1818|promotion
02Bzk|8/8/8/8/2n4P/2K3P1/p1N5/1k6 w - - 1 63|h4h5 c4e3 c2e3 a2a1q|1821|deflection promotion
02I6H|r3k1nr/pp1b1ppp/2nB4/1B1N4/Q2P4/7P/Pq1NKP2/8 b kq - 1 15|e8c8 d5b6 a7b6 a4a8 c6b8 a8b8|1875|mateIn3 sacrifice
02fKi|r2q1nr1/pp2pk1R/2p1pb2/3p1nB1/3P1NQ1/2N5/PPP2P2/2KR4 b - - 2 18|f8h7 g4h5 f7g7 f4e6|1847|deflection fork
02jSd|6k1/5p2/p4P2/1p1pP3/2pP4/P7/1P4P1/7K w - - 0 50|g2g4 a6a5 h1g2 b5b4 a3b4 a5b4|1814|quietMove
02rnR|2r5/3k2p1/p2p4/1pqR2b1/2n1Bp2/P7/1PP1Q1PP/2K4R b - - 9 26|c5d5 e2g4 d5e6 e4f5 c8c5 f5e6|1868|pin
033Z0|2rbBR2/pk6/bp2p3/3pP3/8/2P1B3/PP4PP/6K1 w - - 8 28|e8f7 d8g5 f8c8 g5e3 g1h1 b7c8|1826|sacrifice
03NcI|2r2r1k/pbq1Q1pp/1p1p1n2/8/3P1B2/2P5/PP1n1PPP/1BR1R1K1 w - - 0 18|f4d2 c7c6 f2f3 c8e8 e7f8 e8f8|1865|trappedPiece
03Oqv|r2qkn1R/p4pp1/2n1p3/1N1p2P1/1ppPPN2/5P2/PPPQ4/2K5 b q - 0 19|d8g5 h8f8 e8f8 f4e6 f7e6 d2g5|1881|attraction discoveredAttack
03Sst|r3nrk1/pp1b2p1/4p2p/3p4/8/1NPB4/PP3qPP/R2QR2K b - - 1 17|d7c6 e1f1 f2h4 d3h7 g8h7 f1f8|1835|deflection
03TP3|8/p7/5k2/1P6/P6p/5Qp1/5qP1/7K b - - 6 46|f2f3 g2f3 f6e5 a4a5 h4h3 b5b6|1824|quietMove
03wyj|r5k1/p1p3pp/1p2p3/2P1n1r1/5q2/2P3N1/P1Q2P1P/R4RK1 b - - 0 23|f4g4 f2f4 e5f3 f1f3 g4f3 f4g5|1831|fork
03xyI|7b/4p1k1/p2p3p/2pPN3/b3nN1P/5q2/7K/6R1 b - - 1 37|g7f8 f4e6 f8e8 g1g8 f3f8 g8f8|1813|fork mateIn3
042tk|7k/pp2Q2p/7P/5p2/8/1P4q1/P2p4/3R2K1 w - - 0 35|g1f1 g3f3 f1g1 f3d1 g1f2 d1e1|1849|exposedKing fork
043Zg|rnb1k2r/pp2n1Rp/2p2p2/2p1p3/2B1P2Q/2NP1q2/PPP2P1P/R3K3 b Qkq - 0 12|e7g6 g7g6 h7g6 h4h8|1883|capturingDefender
045AU|8/3q1p1R/4p3/3k1nQ1/4p2P/2B5/5PPK/3r4 w - - 9 37|g2g4 d7c7 h2g2 c7c3 g5d8 f5d6|1836|fork
04BxX|3r3r/bpq3k1/p4ppp/4Nb2/2B3P1/1P3n1P/PB3P2/RNQ1R1K1 w - - 1 20|e5f3 c7g3 g1h1 g3f3|1808|pin
04Dsf|1r1k1r2/2p2qp1/1pQp3p/p2P4/4R1BP/8/PPP3p1/2K1R3 w - - 0 32|e4e7 f7e7 e1e7 g2g1q|1891|promotion
04Kar|2r3k1/5p1p/1qP1p1p1/3pP3/Pr3P2/R1Q4P/6P1/2R3K1 w - - 3 27|c3c5 c8c6 c5b6 c6c1|1856|sacrifice skewer
04Qe0|8/pp3k2/1npQ4/3pP3/8/2P1b3/PP2b2q/1K1R1B2 b - - 0 26|e2d1 e5e6 f7f6 d6h2|1862|discoveredAttack
04TgC|8/1pp5/pb5p/4Qk2/3P4/P1P3P1/1q5P/6K1 b - - 6 36|f5g4 e5f4 g4h5 f4f5|1838|mateIn2
04V5S|3qn1k1/1b3pb1/pp1P2pp/2p1p3/P1N5/2N4P/1PPQ1PP1/5BK1 w - - 1 23|c4b6 d8b6 d6d7 e8d6|1867|hangingPiece
04Vom|r1bQ4/3p2pk/3B1p1p/pNP2P2/P3q3/3n4/1P4PP/R4RK1 w - - 0 27|d6f8 c8b7 f1f3 a8d8|1890|discoveredAttack quietMove
04aiA|2r5/5p1p/p2q1kr1/3p4/Q3P3/5N2/P4PPP/3R2K1 b - - 0 30|d6f4 e4e5 f6g7 a4f4|1857|discoveredAttack
04bMQ|3R4/8/p5r1/2P3p1/P7/1K2pk1P/8/8 w - - 0 39|d8d6 e3e2 d6g6 e2e1q|1824|promotion
04bpR|8/5pk1/p7/1p1pPp2/5K1r/2P2RP1/PP6/3Qb1q1 w - - 2 35|g3h4 g1g4 f4e3 g4e4|1821|mateIn2
04crN|r4rk1/pb3p1p/1p2p1p1/2qp1P2/6P1/1P1BP2P/PBPK2Q1/5R2 b - - 0 22|c5e3 d2e3 d5d4 e3f2 b7g2 f2g2|1820|hangingPiece
04xhH|r4rk1/1ppqb1p1/p1np1n1p/4p3/4P2N/1PN1B2P/1PP2PP1/R2Q1RK1 b - - 5 14|f6e4 d1d5 f8f7 d5e4 e7h4 e4h4|1853|fork
052st|5rk1/2r1q2p/b5pQ/3pPpN1/2p2n2/P6R/P4KP1/1B5R w - - 0 34|g5h7 f4h3 h1h3 e7h7|1893|intermezzo
05DKu|r5k1/pp3r2/1q6/3Q4/1P6/P1Bp1P1P/5R1K/2R5 w - - 3 37|d5d3 b6f2 h2h1 f2f3 d3f3 f7f3|1876|hangingPiece
05HWi|r2q1rk1/2pbbp1n/p1np3Q/1p1Np3/1P2P3/PB1P1N2/2P2PPP/R4RK1 b - - 2 14|d7g4 d5e7 d8e7 h6g6 g8h8 g6g4|1852|pin
05IS6|r2qk2r/ppp2ppp/3b4/4Nb2/3QnB2/P6P/NPP1PPP1/R3KB1R w KQkq - 1 12|f2f3 d8h4 g2g3 e4g3 e1c1 g3h1|1887|fork
05IU7|2r2rk1/pbqn1pbp/1p2p1p1/2p1P3/2P3n1/1P3NPP/PBQN1PB1/R3R1K1 b - - 0 15|g4e5 f3e5 d7e5 g2b7|1831|discoveredAttack
05IZx|r1bq1rk1/ppp3p1/5n1p/4b3/8/2PBB3/PP3PPP/RN1QK2R w KQ - 0 12|e1g1 e5h2 g1h2 f6g4 h2g1 d8h4|1839|attraction clearance sacrifice
05JMW|2bnNb1r/r4ppp/p3p2k/1p2N3/1B4PP/8/PP3P2/2KR3R b - - 2 20|f8b4 g4g5 h6h5 e8g7|1843|deflection mateIn2
05USr|r2q1rk1/p1p3pp/2pbbn2/8/3p4/5N2/PPPPNPPP/R1BQ1RK1 w - - 0 11|f3d4 d6h2 g1h2 f6g4|1836|attraction sacrifice
05Wyo|8/8/7k/p7/2p1KP2/8/1P6/8 w - - 0 42|e4e5 c4c3 b2c3 a5a4 c3c4 a4a3|1821|quietMove
05bd6|2rqk2r/1p2b1p1/p3pnQ1/3p4/3P4/2P2N2/PP3PPP/R4RK1 b k - 0 16|e8f8 f3g5 d8e8 g5e6 f8g8 g6g7|1826|mateIn3
05d4D|k7/pp6/2p1rb2/8/K3b3/8/7Q/3R4 w - - 0 44|h2h6 e4c2 a4a3 f6e7 a3b2 e6h6|1808|discoveredAttack fork
05nNw|2r4r/p3bk2/3pn1pp/Q2N1b2/2qN3P/2P1B3/PP3P2/2KR2R1 w - - 1 27|a5a7 c4d5 d4f5 d5f5|1862|hangingPiece
05nku|8/6p1/p7/3p1kp1/2p5/1PP1K1PP/P7/8 b - - 0 36|f5e5 b3b4 d5d4 c3d4|1837|quietMove
069X6|r3r2k/1b5p/p3B1p1/1p3nq1/3p1N2/P2P3R/1PPQ1PP1/4RK2 w - - 8 23|e6f5 b7g2 f4g2 g5d2|1857|fork
06Fnc|k6Q/pp6/3bq3/PPrN1p2/4p3/6Pp/5P1P/3R2K1 b - - 3 34|d6b8 d5b6 a7b6 a5b6 e6b6 d1a1|1896|sacrifice
06MBc|1r5r/2pk1p2/3b3p/p2Rpb1P/4n1p1/2P1B1P1/1P2N1B1/K2R4 b - - 1 29|a5a4 d5e5 e4g3 e2g3|1860|pin
06TSi|8/6pp/3b1p2/B7/1pP2P2/3K2P1/k6P/8 w - - 0 35|d3d4 b4b3 a5c3 d6b4 c3b4 b3b2|1898|clearance sacrifice
06Wrf|2rr2k1/pB3p1p/5p2/5b2/1b6/6P1/PP2PP1P/R1B1K2R w KQ - 1 18|e1f1 f5h3 b7g2 d8d1|1848|mateIn2
06bCO|2Q5/pp3R2/q1nP2p1/7p/4P2P/P5k1/1P6/7K w - - 0 37|c8f8 a6e2 f7f3 e2f3 f8f3 g3f3|1822|exposedKing
06cyh|6k1/5p1p/8/pR6/2r1rp2/7P/PP1KpP2/4R3 w - - 0 31|e1e2 e4d4 d2e1 c4c1|1851|mateIn2
06dhQ|3rk2r/ppp1q1b1/4n2n/6p1/2Q4p/7P/PP2BPPB/RN2K2R b KQk - 1 18|g7b2 c4b5 e8f7 b5b2 e6d4 b1c3|1886|fork
06dpU|3nrk1Q/p7/1p2p3/3p2q1/3Pp2N/P1P3P1/1P3P1P/7K b - - 1 29|g5g8 h8f6 d8f7 h4g6 g8g6 f6g6|1854|exposedKing
06eQx|r5k1/p3R1p1/2p1Qp1p/1pqp1P2/7P/2P3PK/8/8 b - - 3 36|g8h7 e6f6 c5e7 f6e7|1817|pin
005wy|1r6/pp2kpp1/2n1p1n1/3p2PQ/5P2/2PqP3/PP1N4/2KR3R w - - 3 27|h5h7 c6b4 c3b4 b8c8 d2c4 c8c4|1983|mateIn3 sacrifice
008lc|7k/pb1qn2n/1p2R2Q/2p2p2/2Pp4/3B4/PP3PrP/4RK2 b - - 1 27|g2g7 h6g7 h8g7 e6e7 d7e7 e1e7|1912|attraction exposedKing fork
00CXr|r2k2nr/pp2qBb1/3p3p/Q5p1/3n1B2/2N2R2/PPP3P1/R5K1 b - - 1 18|b7b6 a5d5 d4f3 g2f3 a8c8 f4d6|1931|sacrifice
00FND|8/1P6/8/7p/3P4/3k1p1P/4p3/3K4 w - - 0 49|d1e1 d3e3 h3h4 f3f2|1915|mateIn2
00K7b|7k/1p4p1/pP1r4/4qp2/P2Nn3/1Q5P/2N3K1/3R4 w - - 4 48|g2f1 e5f4 b3f3 f4f3 d4f3 d6d1|1909|exposedKing
00WTN|8/7R/B2k4/2pnp3/P7/3KP3/1r6/8 w - - 1 43|a6c4 e5e4 d3e4 d5f6|1985|attraction
00Yuf|5rk1/n1q2ppp/1p1bpn2/1B1p1b2/NP1P4/P3PN2/3B1PPP/3Q1RK1 w - - 0 19|b5e2 f5c2 d1a1 c2a4|1905|interference
00cxg|r2qk2r/1p2bpp1/p2pp3/8/4b2P/4B3/PPPQB3/2K3RR b kq - 1 17|g7g6 d2d4 e4h1 d4h8 e8d7 h8d8|1948|fork
00eak|4r1k1/5pp1/5n1p/P5r1/7q/1QP1p1PP/1P3P2/R3RBK1 w - - 0 27|g1h2 f6g4 h2g2 g4f2|1935|pin
00p93|1k1r1b1r/n1p3p1/p5p1/1pn1P3/P2B2Pq/2P2Q1P/1PB1K3/R6R b - - 0 24|c5e6 d4a7 b8a7 a4b5 d8d2 e2d2|1980|pin
01UsT|r3r1k1/pp2qp1p/3b2p1/3p4/3P2n1/1PN5/PBP1BPPP/R2QK2R w KQ - 6 15|h2h3 g4f2 e1f2 e7e3 f2f1 d6g3|1969|attraction sacrifice
01Vce|2r4r/6b1/8/1b1pPQ1k/2p2P2/4P3/PP1B3q/2K5 b - - 7 33|h5h4 d2e1 h2g3 f5g5 h4h3 g5g3|1963|mateIn3 pin
01WwV|8/8/8/3KPk2/p7/1pP5/1P6/8 w - - 0 45|d5d6 a4a3 e5e6 a3b2 e6e7 b2b1q|1916|promotion
01Z4Y|2r2rk1/3b1p1p/3p3P/p2Np1q1/1p2Q3/8/PPP5/1K1R3R b - - 1 23|d7f5 e4f5 g5f5 d5e7 g8h8 e7f5|1900|attraction fork sacrifice
01fsb|3q1rk1/1R3ppp/r5b1/p1bN4/6P1/5N1P/P1P2P2/3QR1K1 w - - 1 18|b7d7 d8d7 d5f6 a6f6 d1d7 f6f3|1952|hangingPiece
01oma|r4q1k/1p4pp/1n2Q1pN/p3P3/Pbp1P3/3p4/1P2B1PP/5RK1 b - - 5 25|d3e2 f1f8 a8f8 e6g8 f8g8 h6f7|1939|mateIn3 sacrifice smotheredMate
01qh2|r1b1r1k1/pp1p1Npp/2p2q2/2bn3Q/2B5/3P4/PPP2PPP/R1B2RK1 w - - 0 12|c4d5 f6f2 g1h1 f2f1|1942|deflection mateIn2
01wET|6k1/1P1B1p2/4p3/3pP1Pp/P4K1P/2r5/1R3QP1/2q5 w - - 5 39|f2d2 c1f1 d2f2 f1c4 f2d4 c4d4|1961|mateIn3
01xmi|r1bqk2r/pp2nppp/4p3/2bnP3/8/3B1N2/PP2QPPP/RNB2RK1 b kq - 1 10|e7g6 d3g6 f7g6 e2b5 c8d7 b5c5|1980|clearance fork
01yU9|4r1k1/pp3ppb/1qpb4/3pnPP1/3N4/2N4Q/PPPB2B1/R5K1 w - - 4 23|d2e3 b6b2 a1f1 b2c3|1950|fork
0212b|r3kb1r/ppp2p1p/5Q2/4p3/2B1P3/3P3P/P1P3PK/1q6 b kq - 0 15|b1c2 c4f7 e8d7 f6e6 d7d8 e6e8|1985|mateIn3
022x4|r7/p1ppq1kr/b1p2Npp/4P3/Q5P1/8/PPP2PK1/4R3 w - - 0 25|f6h7 a6b5 a4e4 g7h7|1941|intermezzo
025Rn|2rr1bk1/R4pp1/4p1bp/3n4/1pq1N3/5QBP/1P3PP1/1B2R1K1 b - - 3 29|c4b5 e4d6 f8d6 b1g6|1967|discoveredAttack fork
02Fby|4r1k1/5ppp/8/p7/3Bb3/2P5/P3rPPP/RR3K2 w - - 3 26|b1e1 e4g2 f1g2 e2e1 a1e1 e8e1|1992|deflection
02Mow|r1b2rk1/p1p2ppp/2pp4/2b3B1/3Nq3/2P4P/PP3PP1/R2Q1RK1 b - - 0 12|c8h3 g2h3 e4g6 d1g4 c5d4 c3d4|1950|hangingPiece quietMove
02NZR|r3k2r/pp1bqppp/5n2/1BbpnQB1/8/2N5/PPP2PPP/R3K1NR w KQkq - 8 11|g5f6 e5f3 e1d1 e7e1|1927|doubleCheck mateIn2
02SQK|1r2r1k1/3nbppp/p1q1p3/3pR2Q/3B4/3B4/PPP2PPP/R5K1 b - - 9 19|g7g6 h5h7 g8h7 e5h5 h7g8 h5h8|1966|attraction mateIn3 pin sacrifice
02gI7|r4rk1/2p2pp1/1q2p2p/8/1P4RP/5Q2/P4PP1/3R2K1 b - - 0 23|a8a2 f3f6 b6f2 f6f2 a2f2 g1f2|1971|pin
02gpk|r3kb1r/pp1qnppp/4p3/4P3/3n4/4B3/PP3PPP/RN1Q1RK1 w kq - 0 12|e3d4 a8d8 b1c3 d7d4 d1d4 d8d4|1955|intermezzo quietMove
02ooN|r3rnk1/ppq2pp1/3b1p2/2pP3N/6b1/2PB2P1/PPQ2PK1/R1B4R b - - 0 17|c5c4 h5f6 g7f6 d3h7 f8h7 c2h7|1916|sacrifice
02sI2|3R4/ppp3rk/5Q2/8/2q5/5P2/1P1R2Pr/5K2 w - - 6 34|f1f2 g7g2 f2e3 g2e2 d2e2 h2e2|1985|mateIn3
038eV|r1b1kb1r/p4ppp/1pn5/2pnN3/8/6P1/PP3PBP/RNB2RK1 b kq - 1 12|c6e5 g2d5 a8b8 f1e1 f7f6 f2f4|1958|hangingPiece pin
03Iup|3R2k1/1rp2pp1/p1p1q1bp/8/4p3/P1B1Q3/1PP2PPP/6K1 b - - 0 22|g8h7 d8h8 h7h8 e3h6 h8g8 h6g7|1956|attraction deflection mateIn3 pin sacrifice
03M6W|7k/ppp3rr/1b1p1Q2/4p3/4P1q1/P2P2B1/1PP1RP1P/R5K1 w - - 0 24|f6f5 g4g3 h2g3 g7g3 g1f1 h7h1|1987|mateIn3 pin sacrifice
03Rmn|2kr3r/pp2bpp1/1q2pn2/1b5p/2B2B2/1N3P1P/PP1Q1P2/2R2RK1 b - - 0 17|d8d2 c4e6 c8d8 c1c8|1950|doubleCheck mateIn2
03TNb|5k1r/pN3p2/2n1pQp1/3p2Pq/3P4/2P1K2r/PP3P2/R4R2 w - - 7 29|e3d2 h3f3 f1h1 f3f6 h1h5 f6f2|1906|trappedPiece
03k1q|3r2k1/p1Q2pp1/6rp/5b2/1P1q3P/P2P2P1/4BP1K/3RR3 w - - 0 26|e2h5 d4f2 h2h1 g6g3|1956|deflection
03ow6|5r1k/3P2b1/4B2p/2Q5/Kp6/P7/1rP5/8 b - - 1 44|b4a3 c5f8 g7f8 d7d8q b2b4 a4a5|1921|pin promotion
03r0J|4r1rk/2R1B1bp/2B3p1/8/p4P2/Pb5P/2K3P1/7R w - - 1 32|c2c1 e8c8 e7d6 c8c7 d6c7 g8c8|1986|clearance pin
03rTq|4Q3/2p3pk/1p1r4/pP1Pp3/P3Pp1p/2N2b1q/5PRN/6RK w - - 0 34|e8e5 d6g6 e5h5 f3h5|1911|pin
03tCg|2r2rk1/1p3pqp/p1n3p1/3p2N1/3P1PR1/P2Q3P/1P4P1/2R3K1 w - - 1 28|f4f5 c6e5 d4e5 c8c1 g1h2 g7e5|1922|discoveredAttack
03vMK|1rq1b1k1/2p2ppp/3p4/8/2Q2PP1/1BB1n1rP/PPP2R1K/3R4 w - - 3 28|c4d4 g3h3 h2h3 c8g4|1928|attraction sacrifice
03xAn|3r3k/5p1P/p1Q2P1b/q4Pn1/2p5/2p5/PPP1B3/1K4RR w - - 1 27|h1h6 a5b4 c6b7 b4b7|1926|pin
03xYR|6k1/5pp1/4p2p/4P1q1/2pP4/1rn3P1/2R1QK1P/R7 w - - 0 29|e2c4 g5f5 f2g1 f5c2 a1a8 g8h7|1926|fork
03zfX|1rb2rk1/p1q2pnp/2pp1Q2/1p4P1/4P3/1P3NNP/P7/1K1R3R w - - 5 27|d1d6 g7e8 d6c6 c7g3|1950|fork skewer
043aO|4r1kb/Q6p/2p1p3/4nppN/1q6/2N1P3/Pr3PPP/2R2RK1 b - - 5 23|e5d3 a7d7 g8f8 d7d3|1909|fork
04DGM|3r2k1/q3b1pp/p3p3/2n5/5P2/PPR2RKP/1BQ5/8 w - - 0 37|b3b4 c5e4 g3g2 d8d2 c2d2 e4d2|1989|fork
04DZk|r3kb1r/pbp1p1pp/1pn2n2/3q1p2/2QP4/5NP1/PP2PPBP/RNB2RK1 w kq - 1 9|f3e5 d5g2 g1g2 c6e5 g2g1 e5c4|1911|discoveredAttack sacrifice
04GIG|r2qkb1r/pp2nppp/2n1b3/2ppp1P1/2P4P/1QN5/PP1PPPB1/R1B1K1NR b KQkq - 4 7|d8d7 c4d5 e7d5 g2d5|1947|fork
04QBi|2kr1b1r/pp1n1ppp/Q1p1pn2/7q/4PB2/5N2/PPP1BPPP/2KR3R b - - 7 12|h5g4 a6c6 b7c6 e2a6|1961|clearance mateIn2 sacrifice
04ViB|8/5kpp/4N3/4bP2/p7/P3B2P/1Pp5/K1Rr4 w - - 1 37|e6f4 e5d4 a1a2 d4e3 c1c2 e3f4|1981|fork pin
04W0F|3r2k1/1Q5p/8/1pP2pq1/1Pb2R1R/P4PPK/4r3/8 b - - 4 42|d8d2 b7h7 g8f8 f4f5 f8e8 f5g5|1916|fork
04aUC|1r1r3k/1R1b2p1/4pn1p/p6q/3p1P2/P2B2Q1/1P4PP/4BR1K w - - 1 27|e1a5 h5a5 b7b8 d8b8|1975|hangingPiece
04hNd|8/7p/2p5/3q1pQ1/4p3/5kPP/3P1P2/6K1 b - - 2 35|d5d3 g5h5|1965|mateIn1
04jT2|8/8/p1k5/Pp6/3Pp1p1/4P1P1/2K5/8 w - - 8 68|c2d2 b5b4 d2c2 c6b5 d4d5 b5a5|1902|quietMove
04q2K|2rqr1k1/p2n1p2/1p2P2Q/2p2p1P/3p4/3P2P1/PPP2PK1/R3R3 b - - 0 24|d8f6 e6d7 f6h6 e1e8 c8e8 d7e8q|1960|discoveredAttack fork promotion
04q9k|rnb2rk1/pp6/4p2p/3p4/3P4/PPqB2QP/5PP1/R4RK1 b - - 1 22|g8f7 d3g6 f7g7 g3c3|1947|discoveredAttack
04sdS|r3k2r/pb1p1ppp/2nBp3/1BP5/1P6/q3PK2/3Q1PPP/3R4 b kq - 3 21|c6b4 c5c6 d7c6 d6b4 a3b4 d2b4|1915|discoveredAttack
04y3x|1r2n3/2R1k3/4p2p/3pNpp1/3P4/4PP1P/r5P1/2R2K2 b - - 0 35|e7f8 e5d7 f8g8 d7b8 e8c7 c1c7|1969|fork
0542a|r1bq2nr/pppp1kpp/8/2b1N3/3nPp2/8/PPP3PP/RNBQK2R b KQ - 1 7|f7e6 d1g4 e6e5 c1f4|1970|sacrifice
055jM|r4k1r/ppqb2pp/4p1B1/3pP3/8/2bQ2B1/P1P2PP1/RN3K1R b - - 6 17|c3a1 d3f3 f8e7 g3h4|1975|mateIn2
058Fh|Q7/5pk1/4R2n/2P4p/3P2pP/4P1P1/1rpq4/5RK1 w - - 2 50|e6g6 g7g6 a8e4 g6g7|1923|hangingPiece
05Kk4|1k1r3r/pp1nbpp1/2p1pn1p/q4b2/3P4/1BP1BN1P/PP2QPP1/1NKR3R w - - 1 16|b1d2 a5c3 b2c3 e7a3|1914|mateIn2 sacrifice
05LeR|5r1k/bp6/p1p3p1/4p2p/7P/2PRNrP1/PP2RP2/6K1 w - - 1 29|d3d7 f3f2 e2f2 a7e3|1945|capturingDefender deflection pin
05V7Z|Bn2r1k1/p4ppp/3p4/2p3bP/3p2P1/1P1Q4/1PP1N2q/R2NK3 w Q - 0 21|d1f2 h2g1|1914|mateIn1 pin
05m8V|rn2k2r/1b1pqpp1/p3p3/1p2P2p/3N1Pn1/2NB4/PPP3PP/R2Q1RK1 w kq - 0 12|d1e2 e7c5 c3e4 c5d4|1947|pin
05mps|r5k1/1pp2q2/pb2rp2/nP2p1Bp/P3R3/2Pn1NP1/Q2N1PKP/3R4 b - - 0 23|f6g5 f3g5 f7f2 g2h1|1996|fork pin
05vpY|8/8/6RP/2k5/1p2r3/4p3/4K3/8 b - - 0 60|c5d4 h6h7 e4h4 g6g4 h4g4 h7h8q|1968|deflection promotion
05wz4|8/p1k5/bpQp4/2pP4/2P3pP/2r3P1/P3r3/6K1 b - - 1 45|c7d8 c6d6 d8c8 d6f8 c8c7 f8g7|1953|exposedKing
067Ep|8/2k2B2/p2p3n/1ppPp2P/4KP2/8/PP6/8 b - - 0 47|e5f4 f7e6 f4f3 e4f3|1997|quietMove
06Gr2|1r4k1/2p2ppp/8/p3rb2/P1K5/1B3P2/Rb1N2P1/3R4 w - - 2 28|a2b2 b8b4 c4c3 e5e3|1975|mateIn2
06HBS|3r3k/4b1p1/2Rp3p/1Q1Rp3/1B6/P4qPP/1P6/7K w - - 2 38|h1g1 f3g3 g1f1 d8f8 f1e2 f8f2|1928|exposedKing
06OET|1k1r3r/pp2np1p/5p2/q1b2b2/8/1BN2N2/PP2QPPP/2KR3R w - - 13 19|e2b5 a5c3 b2c3 c5a3|1928|mateIn2 sacrifice
06Tj8|6k1/6pp/5r2/p3qp2/Pnp5/Q1R1P2P/6P1/3R2K1 w - - 0 34|a3c1 b4a2 d1d8 g8f7 c1d1 a2c3|1993|fork
06com|r4rk1/pp3pp1/2p2q1p/8/6Q1/1PbRB2P/P4PP1/5RK1 b - - 7 23|a7a5 d3c3 f6c3 e3d4 c3d4 g4d4|1992|sacrifice
06fd1|1k1r3r/p4p1p/4p3/4bb2/2n4P/2N3R1/PPPB1PB1/2KR4 w - - 6 24|f2f4 d8d2 d1d2 e5f4|1949|capturingDefender pin
06n2c|4k3/1pp4p/3p2pP/6P1/5P2/pP6/P1PK4/8 b - - 1 34|e8e7 f4f5 g6f5 g5g6 h7g6 h6h7|1987|sacrifice
06s5z|r4rk1/pbppqppp/B1n2n2/8/8/P1N2N2/1PQ2bPP/R1B1R1K1 w - - 0 15|g1f2 e7c5 c1e3 f6g4 f2g3 g4e3|1980|deflection
06ydp|3r2k1/1b3pbp/1N4p1/3P1p2/1Q6/6P1/qP3PBP/4R1K1 w - - 1 34|b4c4 a2a5 b2b4 a5b6|1964|fork
07Hd9|r5b1/6R1/p7/1p5k/2n3p1/P5P1/8/2B3K1 b - - 0 37|c4e5 g7g5 h5h6 g5g8 h6h7 g8a8|1900|discoveredAttack fork
000qP|8/7R/8/5p2/4bk1P/8/2r2K2/6R1 w - - 7 51|f2f1 f4f3 f1e1 c2c1 e1d2 c1g1|2087|exposedKing skewer
00NEO|4qr2/pR1b2pk/5p1p/4pPP1/3bB3/3P3Q/P1r4P/4BR1K b - - 0 24|d7c6 h3h6 h7g8 h6g7|2029|mateIn2 pin
00OPc|1k1rr3/ppp1q3/8/4nQNp/8/2P4P/PP4P1/2K1R2R w - - 0 25|g5f3 e5d3 f5d3 d8d3 e1e7 e8e7|2013|fork
00dWq|2r1kb2/5p1p/p3p3/1p2P1Q1/1Pq5/P1p3P1/2P4P/2KR1R2 w - - 0 28|g5f4 f8h6 c1b1 h6f4|2061|pin
00lJm|5r1k/ppp1nBp1/3pN3/7p/3P3P/2P2RK1/PP3QP1/1q5r b - - 6 26|f8f7 f3f7 b1d3 f2f3|2086|hangingPiece
00vuv|r3r3/2q1b1pk/p3P1Np/5Qp1/8/3p4/PPp2P2/2R1R1K1 b - - 1 30|d3d2 g6f8 h7g8 f5h7 g8f8 h7h8|2058|doubleCheck mateIn3 sacrifice
00x5X|7r/Bp1k1ppp/b7/4P3/1b1N4/8/PP3rPP/R2K3R w - - 0 19|d4c2 f2d2 d1c1 h8c8 h1d1 c8c2|2099|pin
011LP|8/2k4p/p3Pp2/1p6/1P1Kp3/P7/6PP/8 b - - 1 36|f6f5 g2g4 f5g4 d4e4|2063|deflection
018eM|r3kb1r/1p1b1pp1/pq3p1p/3p4/3P4/2N2N2/PPP1QPPP/R3K2R b KQkq - 1 11|f8e7 e2e7 e8e7 c3d5 e7d6 d5b6|2059|attraction fork sacrifice
01E12|2k5/1pp1r1bQ/pr2p3/3p1p2/q2P4/P2NP3/1PP3PP/K3RR2 b - - 0 25|g7d4 h7e7 d4b2 d3b2|2041|hangingPiece
01Xw1|r2q1r2/3b1pk1/p2p1n2/npp1pPN1/4P1PQ/PBPP3P/2P5/R4RK1 b - - 2 19|f8h8 g5e6 d7e6 h4g5 g7f8 f5e6|2083|clearance intermezzo sacrifice
01g9c|r4rk1/ppq3pp/8/3pn1B1/8/3B1N1b/PP2NKPb/2RQR3 w - - 0 19|c1c7 e5g4 f2f1 f8f3|2098|deflection mateIn2 pin
01pSj|8/5k2/8/2N1p1p1/1P2Pn1p/2P2P1P/5RP1/1r4K1 w - - 4 37|g1h2 f4h5 g2g3 h4g3 h2g2 g3f2|2012|fork quietMove
01xUb|r1b1k2r/1p2qpbp/p1n1pnp1/8/Q7/2N2N2/PP1B1PPP/2KR1B1R b kq - 9 14|b7b5 f1b5 e8g8 b5c6|2014|pin
025gx|5r1k/2b1Npp1/1p2p2p/1qn5/3Q4/P7/3R1PPP/3R2K1 w - - 0 26|d2b2 b5e8 e7d5 e6d5|2050|trappedPiece
027OD|r2q1rk1/1pp2ppp/1pp5/4B3/1P2P2n/P2P1P2/2PQ1P1P/R4K1R w - - 0 16|h1g1 f7f6 e5b2 h4f3 d2c3 f3g1|2008|fork
02E9M|r2qk2r/p1p2ppp/2pb1n2/3p4/2P2Qb1/1PN1P3/PB3PPP/R3KB1R w KQkq - 4 12|f4g5 h7h6 g5g7 h8h7 g7h7 f6h7|2045|clearance trappedPiece
02NG2|2k4r/Qp3p2/2p3pp/4q3/8/5P2/Pr3P1P/3RR2K b - - 1 25|e5c7 a7d4 h8d8 d4b2|2084|fork
02NcP|r5k1/p4pp1/2p4p/2p5/QPP2BR1/7P/P4RPK/3rq3 b - - 0 28|e1f2 a4d1 h6h5 f4g3|2045|hangingPiece
02Plz|7k/q3r1b1/4N1pp/5p2/7P/1Q2P1P1/8/3R2K1 w - - 2 36|e6g7 e7e3 d1d8 e3e8 g1g2 e8d8|2065|discoveredAttack exposedKing
02XE2|2q3rk/pp2bpp1/n1p4p/5P1Q/1P2NP2/2P5/P6P/6RK b - - 4 27|e7f8 e4g5 c8f5 g5f7 f5f7 h5f7|2044|pin
02fT9|r2q1rk1/p1p1n1pp/1pnp4/bN2pP2/P1P5/5NB1/5PPP/1R1Q1RK1 b - - 0 16|e7f5 d1d5 g8h8 d5c6 a7a6 b5a3|2005|fork
02na8|r3kbnr/ppp1p1pp/2n2p2/8/4QB2/1N6/PqP2PPP/RN2K2R b KQkq - 1 9|e7e5 f4c1 f8b4 e1f1 b2a1 b3a1|2033|trappedPiece
02nkx|6r1/pppk4/2n1q3/3p2rp/3PP3/2P4P/PP2QRP1/RN4K1 w - - 1 24|e4d5 g5g2 f2g2 e6e2|2059|pin
03Bol|3q1rk1/p3ppbp/6p1/8/P4n2/Q3P3/RPrB1PPP/4KBNR w K - 4 20|g1f3 d8d2 f3d2 c2c1|2092|mateIn2 sacrifice
03HqP|B7/4Qpkp/5np1/pp3pb1/5q2/2P2P2/PP3PK1/4R3 w - - 5 28|a8c6 f6g4 e7c5 f4h2 g2f1 g5e3|2037|clearance
03JVD|r7/6P1/8/8/5p2/5P1p/3RK3/2k5 w - - 1 51|e2e1 a8e8 d2e2 h3h2 e2e8 h2h1q|2013|pin promotion
03R9f|3N4/1P2R3/2pp4/pr6/8/2n5/2P2k2/2K5 w - - 7 47|d8c6 c3a2 c1d2 b5d5 c6d4 d5d4|2005|mateIn3
03SUf|r2q3r/pp2kpp1/2n1pb2/3p4/3n2Q1/2NB4/PPPB1PPP/3RR1K1 b - - 6 19|f6e5 e1e5 c6e5 g4d4|2010|capturingDefender deflection
03U1f|1k2r3/p2p4/1p1q2p1/3bPrB1/Q6P/1P4P1/P7/R3R1K1 b - - 0 28|f5e5 e1e5 e8e5 g5f4 d6c5 g1f1|2007|pin
03WmP|8/p4pk1/3Qp3/3bR2r/2p4p/2Pq1P1K/P5P1/5R2 b - - 0 38|d3f1 e5h5 f1h1 d6h2 h1h2 h3h2|2082|hangingPiece
03jS0|r3r1k1/2p2ppp/p1pb4/3p2n1/3P1BNq/2P3QP/PP3PP1/RN2R1K1 b - - 8 19|h4g3 e1e8 a8e8 f2g3 d6f4 g3f4|2061|intermezzo
04HwQ|rn2kbnr/p6p/b1p1p1N1/3q1p1Q/PppPN3/4P3/1P3PPP/R1B1KB1R b KQkq - 0 11|h7g6 h5h8 f5e4 h8g8|2062|hangingPiece
04Mua|6k1/R4p2/P3p2p/3p1rp1/8/8/5r2/R5K1 b - - 5 42|f2b2 a7b7 b2e2 a6a7 f5f2 a7a8q|2018|promotion
04R0B|1r2r2k/6b1/p2pp3/7q/2p1NP2/P3R3/1PPB2Q1/6K1 b - - 5 33|g7d4 d2c3 d4c3 e3h3|2026|pin sacrifice
04UNz|2r3k1/1R4p1/p2p3p/3P1p2/P2QpP2/6qP/2r3P1/6RK b - - 6 29|c2g2 b7g7 g3g7 g1g2 c8c1 h1h2|2021|fork pin
04tY2|6k1/8/5B2/2p5/2r3P1/7P/p1b2K2/2R5 w - - 0 38|g4g5 c4f4 f2e3 f4f6 g5f6 c2b1|2005|sacrifice
05Ba5|r1bk1bnr/pp1pqpp1/2n4p/1NpQ4/2B1PB2/5N2/PP3PPP/R3K2R b KQ - 5 9|g8f6 f4c7 d8e8 b5d6 e7d6 d5f7|2091|deflection mateIn3 sacrifice
05FsC|2r1q1k1/p6p/4p1P1/4Pp2/3p1P2/1Pr1P2Q/P7/4R1RK b - - 0 28|h7g6 h3h6 c8c7 g1g6 e8g6 h6g6|2000|exposedKing intermezzo
05GUn|rnb1kb1r/p2ppp1p/6p1/qP1N4/8/1pR5/PP2PPPP/3QKBNR b Kkq - 1 10|b3a2 b2b4 a5d8 d5c7 d8c7 c3c7|2053|fork
05hkG|r2q3r/p3n1k1/bp1bp1p1/3pP3/3P3B/2PN2QP/PP2B1P1/5RK1 b - - 0 24|e7f5 h4f6 d8f6 e5f6|2079|fork
05qT7|r5k1/5pp1/1pP4p/3p4/p2P4/R3P2P/5PP1/6K1 w - - 1 31|g1f1 b6b5 c6c7 a8c8 f1e2 c8c7|2061|quietMove
0648Q|r2qk2r/ppp1b1pp/3p1n2/4nQ2/3PP3/2N5/PPP3PP/R1B2RK1 b kq - 0 11|e5c4 f5b5 d8d7 b5c4|2019|fork
066tp|r7/1R6/3kp3/p2p4/3P4/Pp2PN2/1Pr5/3K4 b - - 4 40|c2b2 f3e5 a8d8 e5f7 d6c6 f7d8|2026|fork quietMove
06V6c|r1b2rk1/ppq4p/2n1pbp1/3p4/3P4/2NBQN2/PP3PPP/R3R1K1 w - - 2 15|f3e5 f6e5 d4e5 d5d4 e3g3 d4c3|2087|fork
06XtR|1r6/3q1k2/3P3p/3R1P2/8/1pQ2KP1/6P1/8 w - - 8 52|c3b2 d7c6 b2e5 b8e8 e5d4 b3b2|2012|pin
06aT6|4r3/1pp2R1k/3p3p/p2P4/b1Pn2P1/P6P/1K6/5R2 b - - 1 31|h7g6 h3h4 e8e2 b2c3|2081|quietMove
06h3O|rn1Qbk1r/ppBq1ppp/5N2/8/8/P7/2P3PP/R3R2K b - - 0 19|d7d8 c7d6 d8d6 e1e8|2031|deflection mateIn2
06nNY|r2q1bnr/pp4k1/2pp1Nb1/4p2p/B3P2P/3P1Q2/PPP2P2/R3K1R1 w Q - 5 20|g1g6 g7g6 f3f5 g6g7|2029|hangingPiece
077SA|2kr2r1/pppb1pQ1/7p/8/2B1n2q/2P1B3/P4PPP/RN2R1K1 w - - 5 17|g7h6 g8g2 g1g2 d7h3|2098|attraction sacrifice
07AUs|2kr3r/pp4p1/2p3p1/8/3P1qn1/2P1R3/PP4B1/R1BQ2K1 w - - 8 24|e3f3 h8h1 g2h1 f4h2 g1f1 h2h1|2001|deflection exposedKing sacrifice
07AtG|4r1k1/P4pp1/2p2p2/3p4/3P2p1/2BQ1N1q/5P1b/R6K w - - 0 26|a7a8q h2b8 h1g1 g4f3|2061|discoveredAttack
07CCA|2kr2nr/pp4pp/4pp2/4Pb2/Bq1p1P2/5N2/PPP1N1PP/R2QK2R w KQ - 2 14|c2c3 d4c3 d1c1 c3c2 e1f2 b4a4|2024|discoveredAttack exposedKing
07CXf|1k2r2r/8/pPp2p2/Q5p1/1R2B1np/3P2P1/PR4KP/2B1q3 w - - 0 33|a5a6 h4h3 g2f3 g4e5|2039|mateIn2
07W2i|q4rk1/1b1Q1ppp/1b6/4B3/P7/1P4P1/4PP1P/2R2RK1 w - - 1 24|d7b5 b7h1 c1c6 a8c6 b5c6 h1c6|2044|quietMove
07kFt|r2qkb1r/p1pb1ppp/8/1B1npnN1/Q7/2P5/PP1P1PPP/RNB1K2R w KQkq - 0 10|g5f7 d7b5 a4b5 e8f7|2070|intermezzo
07tfu|1k1r4/nP1r2p1/P2b3p/8/4p3/2N1B2P/5PP1/R5K1 b - - 4 31|d7c7 e3a7 b8a7 c3b5 a7b6 b5d6|2046|attraction exposedKing fork
07uFw|r1bqr1k1/ppp2pb1/2n3Q1/3Np1p1/2B1P3/P7/1PPP1PP1/R1B1K2R b KQ - 0 12|f7g6 d5e7 g8f8 e7g6|2021|doubleCheck mateIn2
082K4|3R4/5ppk/8/7p/4P3/1P3P2/P2Q1KP1/2r4q w - - 4 36|f2e3 c1e1 e3d3 e1d1 d3c3 d1d2|2070|pin
08Gdb|4r1k1/p4qBp/2Q2Pp1/4p3/P1P5/1P4P1/3r3P/4R1K1 b - - 0 37|d2b2 e1d1 b2b3 d1d7 b3b1 g1g2|2077|quietMove
08HOd|3r2k1/2p3p1/p1p2b1B/5P2/4p1R1/6QP/PPq3PK/8 b - - 3 31|d8d7 h6g7 d7g7 g4g7 f6g7 f5f6|2046|pin sacrifice
09D2l|8/8/R3nk1p/8/2B2P2/1P1K4/8/4r3 w - - 5 45|c4d5 e1d1 d3e4 d1d4 e4e3 d4d5|2089|deflection exposedKing
09KUf|1rq2nk1/3Nb1pp/1pP5/1R1p1p2/3P4/r3BQ2/6PP/5RK1 b - - 3 29|f8d7 f3d5 g8h8 c6d7|2004|intermezzo
09iHB|r5k1/pp4pp/6q1/3pPr2/2p5/5N2/PP1Q2K1/3R1R2 w - - 4 24|g2f2 f5f3 f2f3 a8f8|2080|attraction sacrifice
09nvK|3r3k/p2N1R2/1p5p/2p1P1p1/P7/1Pr5/6PK/8 b - - 0 38|h8g8 e5e6 d8d7 e6d7 g8f7 d7d8q|2006|promotion
0A8wa|r4rk1/pppq1pp1/2n3n1/6BQ/4N2b/1P6/1PP3PP/1N3R1K b - - 1 20|h4g5 e4g5 f8d8 h5h7 g8f8 h7g6|2094|pin
0ACfA|R7/pp1k1r2/2p2p1n/3p1Pp1/3P4/P1P5/2P5/2KB4 b - - 1 34|a7a6 a8h8 h6f5 d1g4|2022|pin
0AGk6|6k1/5r2/8/2p3p1/3b2P1/3P1p2/5P1B/4RK2 w - - 1 34|h2e5 f7h7 f1g1 h7e7|2022|quietMove
0AJz9|8/4k3/2B5/r2p4/3Pp3/4P1P1/5PK1/8 w - - 5 84|c6b7 e7d7 g3g4 d7c7 g2g3 c7b7|2009|trappedPiece
0AL2v|2r3k1/6Pp/8/2P2p2/p2Bp3/Pr1bP3/3K1PP1/2R4R w - - 4 32|h1h7 g8h7 c1h1 h7g6 h1h8 b3b8|2024|hangingPiece
0ARGF|6k1/5p2/4p1p1/4R2p/2PpN3/3Pn3/1r2N1P1/6K1 w - - 0 32|e2d4 b2b1 g1f2 e3g4 f2f3 g4e5|2032|fork
0ARtb|r5k1/1p1nrppp/pn6/3pB2Q/2qP4/2N3R1/PP3PPP/R5K1 b - - 6 19|g7g6 h5h7 g8h7 g3h3 h7g8 h3h8|2026|attraction mateIn3 sacrifice
0AUTR|8/7p/3k2p1/pp1P3P/3K1P2/8/P7/8 b - - 0 35|a5a4 h5g6 h7g6 a2a3 b5b4 a3b4|2085|quietMove zugzwang
0B4Va|8/p1p3p1/1p3k2/4pP1p/1PP1K2P/8/6P1/8 b - - 0 40|c7c6 b4b5 c6c5 g2g3|2060|zugzwang
0B6zI|r3k2r/ppp2ppp/2qpb3/2bN4/4P3/1QB5/PP3PPP/R4RK1 b kq - 0 15|e8g8 d5e7 g8h8 c3g7|2053|fork
0BAMa|4r1k1/2Q4p/4q1p1/1p6/p1pB4/P1P1n3/1P4PP/5RK1 w - - 0 36|d4e3 e6e3 g1h1 e3f2 f1g1 e8e1|2040|clearance
0BBu7|r3r1k1/1p3ppp/p3b3/q1p4Q/2P4P/1P1p1B2/PB1P2P1/1K1R4 b - - 2 23|a8b8 h5g5 f7f6 b2f6 a5c7 f6e5|2074|pin
0BCge|1r1qb3/6kp/3p2p1/1p6/1P1QP3/5P2/P5PP/2R4K b - - 3 29|d8f6 d4a7 e8f7 a7b8|2044|fork
0BGvj|5R2/k7/p1pN4/Bp2p3/3bP3/3P4/P2r4/K1R5 w - - 2 33|a1b1 d2b2 b1a1 b2b4 c1c3 d4c3|2026|discoveredAttack mateIn3
0BLCZ|1rr2bk1/5ppp/3p4/p2Q4/1q1B4/1P6/2P1RPPP/1K1R4 w - - 1 23|e2e4 b8b5 d5b5 b4b5|2025|trappedPiece
00LZl|r2qkb1r/ppp2ppp/2n5/3pPb2/3n1B2/2NB1N2/PP3PPP/R2QK2R b KQkq - 3 9|f8b4 f3d4 c6d4 d1a4 d4c6 d3f5|2185|deflection fork
00SiY|8/8/3p2N1/3Pp1n1/4Pp1p/3k1P1P/6K1/8 w - - 8 57|g6h4 d3e2 h4f5 g5f3|2111|zugzwang
00dt1|Q7/8/3B4/2p5/Krkn4/8/8/8 w - - 1 54|a4a3 d4b5 a3a2 b5c3 a2a1 b4b1|2143|exposedKing fork mateIn3
00mF3|1r6/6k1/b2p1p2/2qP1Pp1/1pP1P1P1/3Q4/3BK3/7R w - - 4 38|d3h3 c5c4 e2f2 c4e2 f2g1 e2d1|2128|exposedKing fork
00vUf|3R4/p4pkp/2p5/6p1/1P1B4/r3PP2/2r3PP/5K2 b - - 6 31|g7g6 d8d6 f7f6 d6f6 g6g7 f6c6|2182|discoveredAttack
0125B|8/1p6/1Pr2P2/1Rp3K1/3p4/4k3/8/8 b - - 0 44|c6f6 g5f6 c5c4 b5e5|2157|hangingPiece
013U2|r1b2k2/p2pbP2/1pn3pr/1P5p/2B5/P1B3N1/2P3PP/1K2R3 b - - 0 23|c6d8 e1e7 f8e7 c3b4 d7d6 b4d6|2199|attraction exposedKing sacrifice
01B5q|r4rk1/1pp1np1p/p4Qp1/3P3P/P2Nq3/8/1B4R1/5B1K b - - 0 36|e7d5 f6g7 g8g7 d4f5 g7g8 f5h6|2171|attraction doubleCheck mateIn3 pin sacrifice
01DwE|6k1/5pb1/p1p1p1pp/P1Bq4/2bP1Q2/1rP1RN1P/5PP1/6K1 b - - 0 23|d5f5 f4f5 g6f5 f3d2 f5f4 e3f3|2174|clearance fork
01HQ8|r4rk1/pp2qppp/2pp4/4p1B1/2BnP3/P2P1b2/1PP2P2/R1Q2RK1 b - - 1 15|e7f6 g5f6 d4e2 g1h2 e2c1 f1g1|2109|clearance pin
01n09|r3k2r/pB2qppp/2pp4/4n3/1B6/4P1Pb/PPPQ1P1P/R3K2R w KQkq - 0 15|d2d6 e5f3 e1e2 e7b7 e2f3 c6c5|2140|discoveredAttack
02YZG|4qB1k/pp4pp/4K3/2Q1P3/2P5/3r2PP/P7/R6R w - - 7 32|f8e7 e8d7 e6f7 d3f3|2171|mateIn2
02ZzV|8/7b/8/p7/2BNpn2/k1K1p3/P7/8 b - - 9 58|f4d3 c4b3 e3e2 d4c2|2150|mateIn2 quietMove
02hgn|R4r1k/5rq1/1p1p3p/1P4NQ/2PppP2/3n4/6PP/R6K b - - 7 36|f7f4 g5e6 f8a8 a1a8|2197|fork
02tYt|2k5/1RR3pp/2p5/p1N1p2n/P7/1P5P/2nr4/3r1NK1 b - - 6 28|c8d8 c5e6 d8e8 c7e7|2110|mateIn2
0385J|4r2k/1pq3p1/4pr1p/p2b3P/P2b1PP1/3QB2B/1P6/4RRK1 b - - 5 30|d4b2 d3b5 c7c6 b5b2|2136|fork
038oE|2rn1rk1/5pp1/3b1q1p/1p3P1Q/pP1pB2P/3P4/1BP2P2/2KR2R1 b - - 0 24|d6b4 g1g7 g8g7 d1g1 g7h7 b2d4|2132|attraction sacrifice
03IMR|r2qkb1r/pp3ppp/4pn2/1N3b2/Q1nP4/5N2/PP3PPP/R1B1R1K1 b kq - 1 11|c4b6 b5d6 e8e7 d6f5|2121|doubleCheck mateIn2 pin
03R2c|r1b1r3/7k/p2p2p1/1ppP3p/4P1Pq/1P1N1Q1P/P7/3B1R1K b - - 1 35|h5g4 f3f7 h7h6 d3f4 c8f5 e4f5|2107|fork
03YH7|rn3r2/ppq1p1k1/2p3p1/2P1P1p1/6P1/1Q6/PP2B3/R4RK1 b - - 0 23|c7e5 f1f8 g7f8 a1f1 f8e8 b3g8|2138|attraction
03opY|8/1R5p/P2k2p1/2p2p2/3n4/1P6/2r5/1K6 b - - 1 43|d6c6 b7b8 c2e2 a6a7|2169|quietMove
03r91|r3q1k1/3b1p2/3p2pQ/2pPr3/1pP1P1P1/4B2P/P5B1/5R1K b - - 0 32|e5e4 e3g5 e8e5 g5f6 e5f6 f1f6|2167|quietMove
03wPS|5rk1/p4r2/1pB4p/PPp1P1p1/2p3b1/2Q3P1/5q1P/1R1R3K b - - 0 34|f7f3 c3c4 g8g7 c4g4|2164|fork
04GTt|4bk1R/pp3q2/4pr2/3p4/3P4/2P3QP/PP4P1/6K1 b - - 27 38|f8e7 g3c7 e8d7 c7c5|2131|mateIn2
04Pe7|2r3k1/pp4p1/4bq1p/8/1b1P4/2N5/PPQ1B1PP/3R2K1 b - - 1 22|e6a2 c2a4 b4c3 a4a2 f6f7 a2f7|2104|fork
04Qx2|2rq1rk1/3p3p/pb2p1B1/1p2P3/6Q1/P5P1/1n3PP1/2R2RK1 b - - 0 22|d8e7 g6e8 e7g7 g4g7 g8g7 c1c8|2181|discoveredAttack
04hRG|2r3k1/2r2p2/p3pp1p/1p1p4/2n5/P1R4P/1P3KP1/1B1NR3 b - - 3 28|c4b2 c3g3 g8f8 d1b2|2137|intermezzo
0556F|5rk1/5ppb/1pN5/3P1P1P/1PP1n3/4q2P/1QK5/r4BR1 b - - 6 31|a1a2 g1g7 g8h8 g7g8 h8g8 c6e7|2161|attraction doubleCheck mateIn3 sacrifice
05AcG|r4rk1/3p1ppp/p7/2p1PNb1/b1P5/BR4Q1/P2q1PPP/1R4K1 w - - 0 21|b3e3 d2c2 b1f1 c2f5|2142|fork
05CIO|r2N1rk1/4Q1pp/pn3n2/1p6/5q2/1BN5/PP3PbP/R3R1K1 b - - 1 17|b6c4 e7f8 g8f8 d8e6 f8g8 e6f4|2149|attraction fork pin sacrifice
05LmX|7k/8/5PRp/1pr5/4K3/8/8/8 b - - 0 51|c5c6 g6h6 h8g8 f6f7 g8f7 h6c6|2104|discoveredAttack exposedKing
05Too|2r3k1/5pp1/4p2p/1p2P1b1/pP1PB3/P1q1P1P1/Q4K1P/3R4 w - - 3 36|d1d3 c3c1 d3d2 c8c3|2173|clearance
05lpo|8/p7/1p2k3/1Pp2ppp/2P3P1/4KP1P/P7/8 b - - 0 32|f5g4 f3g4 h5g4 h3g4 e6e5 a2a3|2185|zugzwang
06J6T|4r2k/6b1/Q7/P2Rn3/2p1B2p/6qP/1r4P1/5R1K b - - 1 32|g3e3 d5e5 g7e5 a6g6|2171|sacrifice
06PBX|8/6k1/1p5p/p3P1p1/P2K4/1P4P1/8/8 b - - 0 39|g7f7 g3g4 f7e6 d4e4 h6h5 g4h5|2159|quietMove
06xjz|8/8/7p/1p3k2/2p4P/P1P1K3/8/8 b - - 1 53|f5e5 h4h5 e5d5 e3f4 d5c5 f4f5|2155|quietMove zugzwang
06xqS|r1b1kb1r/pppp1ppp/5n2/1BP5/8/q7/P2B1PPP/1R1QK1NR b Kkq - 0 11|c7c6 d1e2 f8e7 d2b4 a3b4 b1b4|2100|pin trappedPiece
073LS|R4bk1/8/6P1/1pr2N2/5K2/p7/8/8 b - - 6 47|c5f5 f4f5 b5b4 f5f6 a3a2 a8a2|2107|hangingPiece
08GkN|8/p1p3pk/b6p/P3p3/2P2r1b/8/2P1RP1P/2Q3K1 w - - 2 31|e2d2 f4g4 g1f1 a6c4 d2d3 e5e4|2152|pin
08Jd8|5k2/4r1p1/P4p2/1PP4p/2Q5/4Pq2/5P2/1K1R4 w - - 1 37|b5b6 f3d1 b1b2 e7d7|2140|hangingPiece
08ODH|5rk1/5pn1/6p1/3P2Q1/3r4/R2p4/P1q2NPP/5RK1 w - - 4 28|f2g4 d4g4 g5g4 c2c5 g1h1 c5a3|2125|fork sacrifice
08Q0k|6k1/2R4p/3p4/1p2pN2/4r3/1PP4P/1P6/4b2K b - - 0 31|e1f2 c7c8 g8f7 f5d6 f7e6 d6e4|2186|fork
08Q8g|R2R4/6pk/7p/5N2/5P2/p3r3/q4PKP/8 b - - 0 37|e3e6 f5h4 e6e8 d8e8|2136|quietMove
08Sdr|1r1r3k/5p1P/3R2pP/4qP2/PnP1P3/1P6/6Q1/1K4R1 w - - 0 38|f5g6 e5d6 g6f7 d6d3 b1b2 d3d2|2165|exposedKing
08UVh|6k1/5pp1/7p/q1p1p3/2BbPn2/BQpP3P/5PP1/6K1 b - - 1 31|c3c2 b3b8 g8h7 c4f7|2190|deflection
08cKt|8/3q2k1/p5p1/5pNp/2b1p2P/4P1P1/1Q3P2/6K1 b - - 7 37|g7f8 b2b4 f8e8 b4c4|2129|fork
08iP2|r4rk1/1p2bppp/p2qpn2/4P3/8/1PBP1P1P/1P2Q3/R3K1R1 b Q - 0 20|d6b6 g1g7 g8g7 e5f6 g7h8 f6e7|2175|attraction discoveredAttack fork
08p1T|Q1kr3r/1pp1bppp/3p1n2/3P4/4Pq2/3B4/PPPN2PP/R5K1 b - - 1 15|c8d7 d3b5 c7c6 b5c6 b7c6 a8c6|2112|mateIn3 xRayAttack
0935z|2k5/1p4R1/1pPp1B2/1P3p1p/4pP1P/r3K3/r7/2R5 w - - 3 34|e3d4 a3d3 d4c4 a2a4|2165|mateIn2
09G02|2R2bk1/5p2/4n2P/3npNPK/5p2/5P2/2p5/8 b - - 1 48|e6c5 c8f8 g8f8 h6h7 f8e8 h7h8q|2168|promotion sacrifice
09MBu|4rrk1/p5pp/1qp3b1/2npP3/3Q4/1PN2B2/P5PP/3R1RK1 b - - 4 22|f8f4 f3d5 c6d5 f1f4 c5e6 d4b6|2142|discoveredAttack
09X01|2r1kbr1/1bqp3p/4BB2/p3N3/3P4/1Q6/1Pn2PPP/R3K2R w KQ - 1 21|e1f1 b7g2 f1g1 g2d5 e6g8 d5b3|2138|discoveredAttack fork
09eed|1rb1k3/4bpp1/p1pp4/q4PP1/8/1PPB4/P2Q4/1NK4R b - - 0 22|c8f5 h1h8 e8d7 h8b8|2124|skewer
0A7T2|rR4k1/5pbp/2rp1np1/4p3/2PpP3/3P1P1N/2qB1QPP/1R4K1 b - - 2 36|a8b8 b1b8 g7f8 b8f8 g8f8 d2h6|2167|attraction
0ABEd|7r/p4p2/1p1r1b1k/5R1p/1P3P2/4BK2/P4P2/6R1 b - - 0 32|h5h4 f5f6 d6f6 e3d4 f6d6 d4h8|2104|sacrifice
0AR06|r3k2r/pp3ppp/1B2p3/1b1pP3/1b6/1P3N2/P3nPPP/R2Q1K1R w kq - 1 15|f3d4 e2d4 f1g1 d4e2 d1e2 b5e2|2121|discoveredAttack
0ARH6|r1b1qknN/pppnbppp/8/3N3Q/3P1p2/8/PPP3PP/R1B1KB1R w KQ - 3 13|d5c7 e7h4 e1d2 e8e3 d2d1 e3e1|2111|doubleCheck exposedKing mateIn3
0ASzV|rnb1kb1r/pp2pppp/3p4/8/8/2PB1N2/Pq1N1PPP/R2QK2R b KQkq - 1 10|b2c3 a1c1 c3d3 c1c8 e8d7 d1c1|2175|skewer
0ATmS|r2r2k1/pb1n1pp1/1p2pq1p/2p1N3/2BP1PQ1/P1P1P3/6PP/R4RK1 b - - 2 15|a8c8 e5f7 g8f7 f4f5 f7e7 f5e6|2176|sacrifice
0AWYq|2k4r/1p2q1b1/p1pr3p/Q5p1/3P1p2/1PP2b2/P5PP/RNB2RK1 w - - 0 17|f1f3 e7e1 f3f1 g7d4 c3d4 e1a5|2128|fork
0AcRz|r3r1k1/1b2bppp/p2p1P2/3p2P1/8/3B1Qq1/PPP5/R1B2R1K b - - 5 20|g3h4 h1g2 a8b8 f1h1 h4h1 g2h1|2152|clearance
0AeMS|6k1/3R2p1/7p/4bQ2/1P6/5PK1/1q6/8 w - - 5 50|g3h3 b2h2 h3g4 h6h5 g4g5 e5f6|2177|exposedKing
0B6nU|6k1/5p2/1p2pqpQ/4b3/3p1PR1/8/P1r2PK1/3R4 b - - 0 40|c2a2 d1c1 a2a8 f4e5|2121|quietMove
0BSZ7|r3k2r/1p2ppbp/pq1p2p1/8/3nPPn1/2NB4/PPPQ2PP/R1B2RK1 w kq - 2 16|c3d5 d4e2 g1h1 b6g1 f1g1 g4f2|2166|doubleCheck mateIn3 sacrifice smotheredMate
0BTNw|8/8/2R5/8/2P2pk1/6n1/2r5/4R1K1 w - - 2 64|c6e6 g4f3 e1f1 g3f1 g1f1 c2c1|2187|attraction
0BjmP|2r3k1/qb3p1p/6p1/p3Q3/Pp1p4/1P4N1/1P3PPP/5RK1 b - - 0 31|c8d8 g3h5 g6h5 e5g5 g8f8 g5d8|2127|fork quietMove sacrifice
0BwVX|8/pp6/2p3k1/8/5KPp/2PP4/P7/8 w - - 2 36|c3c4 c6c5 g4g5 h4h3 f4g3 g6g5|2165|quietMove
0C79A|8/1R2k1p1/6Pp/3pK2P/3Pp3/5p2/5r2/8 b - - 1 46|e7e8 e5d6 f2c2 b7b8 c2c8 b8c8|2112|exposedKing mateIn3
0C7tj|r1br2k1/ppp1qp1p/6pb/4p1n1/2N1Pn2/2P1QN1P/PPB2PPB/R4RK1 w - - 15 18|c4e5 g5f3 e3f3 e7e5|2139|intermezzo
0C9TM|2k4r/Rnp5/4N3/4Pp1p/6q1/5bP1/2R2P1P/5K2 b - - 2 38|h8h7 a7a8 c8d7 e6f8 d7e7 c2c7|2197|deflection mateIn3
0CA66|3k2r1/pQ1b4/4Bn2/8/3n1q2/6Nr/PP3PP1/2R1R1K1 b - - 0 25|d7e6 c1c8 e6c8 b7e7|2118|mateIn2 sacrifice
0CF3T|rnbk1b1r/pp2pBpp/2q5/2B5/1Q6/3P4/P1P3PP/1N3RK1 b - - 4 14|e7e6 c5f8 c6b6 b4b6 a7b6 f8g7|2183|exposedKing
0CIMS|r1b2rkb/pp3p1p/1q3np1/4n1N1/7Q/1BN5/PP3RPP/R6K b - - 1 21|e5g4 f2f6 g4f6 c3d5 h7h5 d5b6|2144|sacrifice
0D2RZ|8/8/2K3p1/1P5p/n4k2/7B/6P1/8 b - - 7 56|g6g5 h3e6 f4g3 e6b3 a4c3 b5b6|2139|quietMove
0DSs5|8/8/6rp/3R4/8/2k2p1P/5P2/3K4 w - - 0 50|d5e5 g6g1 e5e1 g1e1 d1e1 c3c2|2124|exposedKing
0DTo8|3r2k1/1B3ppp/pPP1p3/P3P3/5P2/6Q1/3rp1PP/2q1R2K w - - 0 38|e1c1 d2d1 g3e1 d1c1 h1g1 c1e1|2106|pin
0DfNW|1r5r/pbn1k1b1/1p2p3/2p2p2/6q1/2NB1N2/P1PBQ1PP/4RRK1 w - - 4 24|f3e5 g7e5 e2g4 e5h2 g1f2 f5g4|2146|sacrifice
0Dqyn|8/1r3k1p/p2b3P/Kbp5/4R3/P1P5/8/5R2 b - - 8 48|f7g6 e4e6 g6g5 f1g1 g5f4 e6d6|2170|exposedKing fork
0E0A7|6k1/P6p/Q2pr1pb/5p2/7P/R1B5/2PK1P2/7q w - - 4 28|d2d3 h1e4|2128|mateIn1
0EO68|2r1k2r/5pp1/p3p2p/6q1/PpnPP3/3Q4/1PB2P1P/1R3R1K b k - 2 21|c4d2 f2f4 g5f6 d3d2|2123|interference
00P81|6k1/5p2/4p2p/3pPP2/1R5P/7r/2B5/2b2K2 b - - 0 46|h3c3 b4b8 g8h7 f5e6 c3c2 e6e7|2285|discoveredAttack sacrifice
00fxc|4r2k/1pQ2p2/p4N1p/5P2/1P6/P1Pn1K2/4r3/6R1 w - - 1 36|c7f7 e8e3 f3g4 d3e5 g4h5 e2h2|2225|exposedKing fork mateIn3
012LI|6k1/p4p1p/4bp2/1p2p3/3r4/KP1nQPN1/P5B1/8 w - - 0 33|g2f1 d4a4 b3a4 b5b4|2232|mateIn2 sacrifice
01Dor|8/3k2P1/3Pb3/p1q2p2/1p6/1P4r1/P1P1Q3/1K1R4 w - - 1 39|e2e6 d7e6 d6d7 g3g2 g7g8b g2g8|2230|hangingPiece
026QC|2r5/R7/1p5p/1kq1pr2/1N1p4/P2P1p2/1PP4P/2K2Q2 b - - 0 36|c8c7 a3a4 b5b4 f1e1 c5c3 b2c3|2260|sacrifice
02dIM|3rrknQ/pR3p2/2pq4/3p1BP1/3P4/4P3/P7/1K5R b - - 2 31|d8b8 h8g7 f8g7 h1h7 g7f8 h7f7|2203|attraction mateIn3 sacrifice
03uRJ|3r1r2/p5k1/2p4R/1pp2pK1/4N3/8/PPP5/7R b - - 1 27|f5e4 h6g6 g7f7 h1h7 f7e8 g6e6|2257|exposedKing mateIn3
03vcg|r7/1b3R2/p2Bk3/1ppq3B/3p4/P2Pb1QP/1PP3P1/7K w - - 1 34|d6f4 d5h5 f4e3 h5f7|2222|hangingPiece
0402R|7k/p6p/1p1rrp2/3P4/2P1b3/1P2R1P1/P4p1P/K4R2 b - - 1 37|e4g2 d5e6 g2f1 e6e7 f1c4 e7e8q|2223|promotion
05Sdi|r4r2/p1Pq2kp/1p1N4/3Qp2b/6pP/6P1/PP6/2R3K1 b - - 4 32|h5f7 d5e5 g7g8 d6f5 d7f5 e5f5|2212|quietMove
05fU3|2r3k1/4qppp/4p3/2p1Q3/4P3/2R5/rP3PPP/2R3K1 b - - 0 26|a2b2 c3g3 g7g6 e5b2|2220|discoveredAttack
05gES|3R1bk1/2q2n1p/rn2rPp1/2p1p3/p3P3/1P2NN1P/PBQ2P2/3R2K1 w - - 1 32|e3d5 c7d8 d5e7 f8e7 d1d8 e7d8|2256|hangingPiece
05n2Y|r7/1p4kp/1N3pp1/p1p5/8/2P5/5PPP/5NK1 b - - 1 29|a5a4 b6a8 a4a3 f1e3 a3a2 e3c2|2286|hangingPiece quietMove
063qZ|r3k2r/pp1n3p/2p1B1p1/4q1B1/3bN3/7P/P1P3P1/4RR1K b kq - 0 23|h8f8 e4d6 e5d6 e6f7|2219|doubleCheck mateIn2 sacrifice
066yl|r7/1p1kn1Q1/p2Np2p/3pP3/3P4/4q3/P5PP/5R1K b - - 1 24|e3d4 d6f5 d4c5 f5e7 c5e7 f1f7|2252|pin
06Vhm|6k1/2p1n2p/1bn3p1/3p2Pb/2p1p2q/2Q1P3/1B3PBN/5NK1 b - - 1 25|e7f5 c3h8 g8f7 h8f6 f7e8 f6c6|2205|fork
06aow|2kr2r1/pp3p1p/2p5/5q2/P5p1/4Q3/1PP2P1P/3R1R1K w - - 0 23|e3a7 d8d1 f1d1 f5f3 h1g1 f3d1|2229|attraction fork
06cPX|5bk1/4rp1p/p2p1Qp1/1p1P4/8/2P1q3/PP4PP/1B3R1K w - - 8 30|f6d6 e3f2 b1d3 e7e1|2252|clearance pin
06tor|r1b2rk1/ppp3p1/1bp5/4P2p/5p1q/2NP3P/PPP1QPP1/R1B2RK1 w - - 0 15|e5e6 f4f3 e2e4 h4g3 e4f3 f8f3|2200|pin
07AfS|r2qr3/1bp3kp/2n2p2/3Q1P2/1bB5/2N2P2/PP4PP/R3K1NR w KQ - 1 17|g1e2 e8e2 e1e2 c6d4 e2d3 b7d5|2218|attraction discoveredAttack exposedKing pin sacrifice
07e02|2q2r2/3kp3/p1ppn1Q1/N1P3b1/1P6/5p1b/PB2P2P/1R1R3K w - - 0 33|e2f3 h3g2 h1g2 e6f4 g2h1 f4g6|2260|attraction fork sacrifice
080mc|r1bqkb1r/ppp2N2/2npp2p/8/3P4/4P1n1/PPP1BPPP/RN1QK2R b KQkq - 0 9|d8f6 f2g3 e8f7 h1f1|2227|pin
09EGC|5k2/5pp1/1p2p2p/p2qP3/1r3B2/Q7/5PPP/4R1K1 w - - 0 32|e1b1 d5e4 b1c1 e4f4|2267|fork
09Gxp|8/5k2/8/ppp5/6PP/P1P5/2P5/7K w - - 1 39|h1g2 a5a4 c3c4 b5b4|2271|quietMove
09m48|rn2k2r/1p2ppb1/p1p4p/4P2P/2P1Nqp1/P7/1P2Q1P1/1K1R2NR b kq - 1 18|g7e5 d1f1 f4f1 e2f1|2269|trappedPiece
09qfQ|5r1k/PQN2q2/3p3p/4pn2/8/2PP4/5bPp/R4R1K w - - 0 33|f1f2 f5g3 h1h2 f7h5 h2g1 h5h1|2202|mateIn3
0A1Mh|8/1p5p/p5p1/1PPk1p2/P2rpP2/1R5P/5PK1/8 b - - 0 30|d4a4 c5c6 b7b6 b3c3 a6b5 c6c7|2231|quietMove
0ApKq|8/5p2/1pk2p2/p2p1P1p/2PP2pP/PP2K1P1/8/8 w - - 2 41|e3f4 a5a4 b3a4 d5c4 f4e4 c6d6|2253|deflection
0BHm0|2r2r2/pq2bpk1/2b1p2p/1p2P1p1/1PpPN1Q1/P3P3/3N2PP/1RR3K1 w - - 8 26|c1f1 h6h5 g4h5 c6e4 d2e4 b7e4|2252|deflection
0BJQ6|1b2r1k1/1R3ppp/p7/4n3/1P3rP1/P2K4/B1Q5/7R w - - 13 42|d3e3 e5c4 e3d3 e8e3|2210|doubleCheck mateIn2
0BRGl|1r6/6pk/6Rp/4Pp1q/2Qp1P2/P7/8/1rKN2R1 w - - 3 38|c1c2 h5d1 g1d1 b8b2 c2d3 b1d1|2293|deflection exposedKing mateIn3 sacrifice
0BatK|Q7/8/8/3P4/PN6/2P3kP/4K1b1/5q2 w - - 0 50|e2e3 f1f2 e3d3 g2f1 d3e4 f2f4|2298|exposedKing mateIn3
0CapR|r1k3nr/p1p2Qpp/2pbN3/8/7q/2N5/PPPB1P2/R4RK1 w - - 1 17|d2f4 g8h6 f7g7 h8g8 g7g8 h6g8|2263|clearance pin
0CpiH|r4rk1/p1p2p1p/2pq1np1/4b3/4P3/2NP2P1/PPPB3P/R2Q1RK1 w - - 0 16|d2g5 e5c3 b2c3 d6c5 d3d4 c5g5|2254|fork
0D4Kj|r1q2rk1/pppb1ppp/3b4/3P2RQ/2B5/7P/PP3PP1/R1B3K1 b - - 2 15|f8e8 g5g7 g8g7 c1h6 g7h8 h5f7|2290|attraction deflection sacrifice
0DI4p|2r1r1k1/1pq3p1/p2R3p/P1Pb4/3Q4/7P/4B1P1/R5K1 b - - 0 28|c7c5 d4c5 c8c5 d6d5 c5d5 e2c4|2215|pin sacrifice
0DJ8X|1r3rk1/p5bp/2ppb1p1/8/2P2q2/3QN3/PP2PP1P/1RB2RK1 w - - 0 19|b2b3 g7e5 e3g4 f4g4|2221|quietMove
0DmeC|4rr2/3q1kp1/pb1p1Np1/1p6/1PPp3Q/P7/8/5R1K b - - 0 36|g7f6 h4h7 f7e6 f1e1 e6f5 h7d7|2243|deflection
0E3g5|8/5B2/3p1p2/4kp2/7P/6P1/3bK3/8 b - - 4 59|d6d5 e2d2 f5f4 g3g4|2297|hangingPiece
0E7V8|8/6R1/6p1/p6p/P5kP/6P1/1r4K1/8 w - - 4 39|g2f1 g4f3 f1g1 b2g2 g1h1 g2g3|2282|exposedKing
0EStt|rn1q1rk1/p1pp1ppp/1p3nb1/4p1B1/2B3NP/P1P5/1P1Q1PP1/R3K2R b KQ - 0 12|h7h5 g5f6 g7f6 d2h6 h5g4 h6g6|2213|clearance pin
0EbxV|2r2rk1/4qpp1/b3p2b/p2pP2P/3B2Q1/2P3R1/P4RB1/6K1 b - - 4 34|c8b8 f2f6 a6e2 g4e2|2202|pin
0F4Rh|2kr1b1r/1pq1p1p1/p3p2p/2Nnn3/8/P4N2/1PPP2PP/R1BQ1RK1 w - - 0 15|c5e6 e5f3 d1f3 c7b6 g1h1 b6e6|2283|fork
0GLTs|5r2/8/8/1R6/2pN4/P1P1P1k1/8/5bK1 w - - 0 48|b5b7 f1d3 b7g7 g3h3|2223|quietMove
0GOqY|2b5/6k1/ppp1P1p1/3B1nQp/1qP2p2/1P6/P5PP/3R2K1 w - - 0 31|d5c6 b4c5 g1h1 f5g3 g5g3 f4g3|2259|fork
0GZ3L|3r2k1/r5b1/1R6/5R2/2p1p3/1pP1P3/1P3PP1/1NK5 w - - 3 31|b6b5 a7d7 b5d5 d7d5 f5d5 d8d5|2245|quietMove
0GftU|4rr1k/1pqbbppp/p2p4/3P4/3p1B2/2PB2Q1/PP4PP/4RRK1 b - - 1 20|d4c3 e1e7 e8e7 g3h4 e7e4 d3e4|2207|sacrifice
0HoaF|r5k1/p1p2ppp/6r1/3q1n2/5B2/Q1P3P1/P4P1P/R4RK1 w - - 1 20|a1d1 d5f3 a3a5 f3f4|2223|pin
0I3Ia|5rk1/4qpp1/2p5/1p1n1PN1/5nQ1/p1PB4/PP6/1K3R2 b - - 0 33|f4d3 g4h4 e7g5 h4g5|2273|quietMove
0IShe|1rr3k1/1b3ppp/p3pq2/2QpN3/1P3P2/P1n2P2/2P1B1PP/R4RK1 w - - 3 22|c5e3 f6f4 e3f4 c3e2 g1h1 e2f4|2211|attraction deflection fork sacrifice
0IZXZ|r1bq1rk1/p3nppp/1bpp4/8/2P1N3/3B2Q1/PP3PPP/R1B1K2R b KQ - 1 13|d6d5 e4f6 g8h8 g3h4 h7h6 c1h6|2231|pin
0Ilye|r2qk2r/1bpn1pbp/pp2p1p1/1B2P1B1/6n1/2N2N2/PPP2PPP/R2QR1K1 b kq - 1 12|b7f3 b5d7 d8d7 d1f3|2294|intermezzo
0Inao|r4rk1/p1pn1ppp/1p1b2n1/1P1P2q1/2BpP3/P4Q1P/1B1N1PP1/3R1RK1 w - - 0 17|d2b3 d7e5 f3f5 g5f5 e4f5 e5c4|2296|fork
0Inj5|2rq2r1/p2n4/2b1pk2/2pp1pN1/5P1Q/PP2P3/2P3PP/R4RK1 b - - 2 21|f6e7 h4h7 e7d6 g5f7 d6c7 f7d8|2207|fork
0JwZr|5q2/4p1P1/2pp4/5Nk1/1nnPP2R/r1P5/8/2K2R2 b - - 0 34|f8f5 g7g8q g5h4 f1h1 f5h3 h1h3|2218|fork promotion
0KJqo|6k1/ppp2ppp/1r3q1P/3p4/5P2/P3rBQ1/1PP3P1/2KRR3 w - - 4 22|c2c3 e3c3 c1b1 c3c1 b1c1 f6b2|2248|attraction discoveredAttack mateIn3 sacrifice
0KReq|8/6p1/5p1p/8/4kPK1/8/6PP/8 w - - 6 55|g2g3 g7g6 f4f5 h6h5 g4h4 e4f5|2278|deflection quietMove
0L6iT|3q1rk1/1pp2ppp/3p4/2n1pN1N/4P3/2rP4/5QPP/5R1K b - - 1 21|g7g6 h5f6 d8f6 f5h6 g8g7 f2f6|2255|discoveredAttack sacrifice
0LqFe|r1b1k2r/1p4Qp/p2qppp1/8/2B3n1/8/PP3PPP/2RR2K1 b kq - 1 19|d6f8 c4b5 a6b5 c1c8 a8c8 g7d7|2201|discoveredAttack exposedKing mateIn3 sacrifice
0LzSU|5Q2/6r1/1p1pP1pk/p1pP4/2P5/P4KR1/1P6/3q4 w - - 6 44|f3f4 g6g5 f4e3 d1e1 e3d3 e1g3|2213|fork
0Min6|1rr1k1q1/p7/1p5R/4Qp2/3p4/6P1/PP6/1K6 b - - 8 40|e8d7 h6d6 d7c7 e5e7|2204|mateIn2
0MtiM|2k3r1/pppn1p1p/5p1r/5P2/P3R3/2Q3N1/1PP2qPP/R6K w - - 1 27|a1e1 d7e5 e1f1 f2g3 c3g3 g8g3|2225|pin quietMove
0Mwki|8/p1R2ppp/2p2r2/r7/3P4/P1Pk3P/R4KP1/8 w - - 3 30|f2e1 a5f5 a2d2 d3c3|2257|quietMove
0Nf9S|6k1/5p2/2b1pP1p/1pP3pP/3KP3/1R4PB/2P5/4r3 w - - 6 37|e4e5 g5g4 h3g4 e1e4 d4d3 e4g4|2294|fork
0Nlv1|2r3k1/4p1bp/p2p1pp1/q2P4/3BP3/1Q3P2/PP4PP/1K5R w - - 0 22|h1c1 c8c1 b1c1 g7h6 d4e3 a5e1|2216|attraction
0NncB|5rk1/p4pp1/3Q3p/4p3/4q3/7P/PPr2P2/K2R2R1 b - - 3 22|e4e2 g1g7 g8g7 d1g1 g7h7 d6f8|2222|attraction deflection sacrifice
0Nuvy|3r1rk1/ppqb1pbp/6p1/5P1n/4P3/2NB3P/PPP1Q1P1/R1B2RK1 w - - 1 15|g2g4 g7d4 f1f2 c7g3|2244|pin
0Oib2|6r1/ppq2p1k/8/5b2/1B1NP1r1/8/P4Rp1/R2Q2K1 w - - 0 30|f2f5 c7h2 g1h2 g2g1q d1g1 g4h4|2221|attraction exposedKing mateIn3 promotion sacrifice
0PSpy|rn2kb1r/1b3ppp/pq2pn2/1p1P4/2pN1B2/1BN5/PPP2PPP/R2QR1K1 b kq - 1 12|f6d5 d4e6 f7e6 c3d5 b7d5 d1d5|2266|intermezzo pin
0Pe8U|6k1/2Q5/3prqp1/p1p2r1p/2Pb4/1P3P2/P2B3P/2R2R1K b - - 0 27|f5f3 c7c8 g8h7 c8b7 e6e7 b7f3|2225|exposedKing
0Q90Q|3q2kR/3p2b1/p3p1r1/1pn1B3/2b5/P1P5/7Q/4K3 b - - 1 29|g7h8 h2h8 g8f7 h8h7 g6g7 h7g7|2290|exposedKing
0QlVe|5k2/BR6/6r1/p3r3/6K1/1P1n2P1/P4p2/5R2 w - - 10 42|g4h3 d3f4 g3f4 e5h5|2209|mateIn2 sacrifice
0RKHa|r2q1r2/pp2bpBk/2p2n2/3p4/4P3/1NPB4/PP2KP1P/R5R1 b - - 0 17|f8g8 e4d5 f6e4 d3e4 f7f5 e4f5|2285|discoveredAttack exposedKing mateIn3
0Rh6M|8/7p/1p4p1/p1b3P1/P1P4P/1P2p2k/3K4/4B3 w - - 0 41|d2e2 h3g4 e1c3 g4h4|2241|zugzwang
0SZiQ|8/6K1/5p2/2p1k1p1/p1P3P1/P6P/8/8 w - - 4 43|g7f7 f6f5 g4f5 e5f5 f7e7 f5e5|2294|zugzwang
0Sepn|8/8/2k1Rp2/p2n4/P2R1Pn1/1r4P1/6K1/8 b - - 2 43|c6d7 f4f5 g4e3 e6e3 b3e3 d4d5|2292|pin quietMove
0SgkP|8/p3r2p/1p4p1/8/2B1k2P/2PR1nP1/P4K2/8 b - - 2 48|f3e5 d3d4 e4f5 d4f4|2232|mateIn2
0VCFR|r3r1k1/6p1/1p3p2/pNp1p1q1/P3Q3/1P1P1K2/2P2P2/7R b - - 5 35|f6f5 e4d5 g8f8 h1h8 f8e7 d5e5|2286|interference
0VKDy|8/2r3P1/p6K/4p3/1p2k3/2p5/PPR2P2/8 b - - 0 43|c7g7 h6g7 e4d3 b2c3 b4c3 c2c1|2261|hangingPiece
0WAQI|3k3r/1ppb2p1/r4n2/pN4p1/5bq1/1B1Q4/PB5P/1K1RR3 b - - 5 23|h8h2 b2f6 a6f6 b3e6 g4e6 e1e6|2266|pin
00DZe|8/5k2/7p/p1P1bPpP/Pp2P3/1P1pBK2/8/8 w - - 1 47|e3f2 g5g4 f3e3 e5d4 e3d3 d4f2|2378|deflection skewer
01zXC|8/8/4kpp1/8/5PP1/5K2/8/8 w - - 1 52|f3g3 e6d5 f4f5 g6g5 g3f3 d5d4|2365|quietMove
024nn|2k5/1bp3pp/1p2p3/2n1b3/2P5/Q4rqP/PP1rB1P1/4RRBK w - - 0 25|e2f3 g3g2 f3g2 b7g2|2372|mateIn2 sacrifice xRayAttack
02nDq|r3k2r/ppnqn1pp/2pb1p2/3p4/3P4/P2Q1N2/1PPBNPPP/R3R1K1 b kq - 2 13|e7f5 e2g3 f5e7 g3f5 e8g8 f5d6|2392|discoveredAttack
02ph8|r4r2/2p2qk1/2Pp2p1/p2PP1Q1/6n1/P5Nb/3R1BpP/4R1K1 b - - 0 32|g4f2 g3h5 g7h8 h5f6|2321|pin
03Cdz|r1b1rnk1/pp1n1p1p/4p1pP/3pP3/3Q1P2/2N3q1/PPPKB1P1/R6R b - - 2 18|b7b6 e2f3 c8a6 h1h3 g3h3 g2h3|2304|trappedPiece
03Idr|r1b2k1r/p1bp2p1/1pn4p/2p2q2/4N2N/1Q6/PP3PPP/R1B1R1K1 b - - 3 15|f5g4 e4g5 c7h2 g1h1|2355|quietMove
041Ts|8/p7/2p2ppk/1q6/2nP2P1/2pR4/PP2Q3/1K6 w - - 1 34|d3h3 h6g5 b1c2 c4a3 b2a3 b5e2|2322|discoveredAttack pin
04g9x|3r3k/ppr3pp/8/1Q1pN3/P2P1PPq/7P/4R1K1/8 b - - 4 45|c7c3 e5f3 h4f6 e2e8 f6f8 e8f8|2352|clearance
05EbJ|3r2k1/3B1pp1/p7/Pp3Q1p/5n2/q6P/8/2KRR3 w - - 4 38|c1d2 a3b2 d2e3 f4g2 e3f3 g2h4|2338|exposedKing fork
05FjS|8/r3k1p1/4p3/ppQb2N1/2pP2pP/2P5/PP1q1rP1/1K2R2R b - - 8 29|e7f6 e1e6 d5e6 g5e4|2368|sacrifice
05Jhz|8/4p3/8/k1K1Pn2/p7/2P5/8/3B4 w - - 0 54|d1a4 a5a4 c5d5 f5g7 c3c4 a4b4|2395|hangingPiece quietMove
05Pl3|8/3k1r2/p6P/3p1PQ1/6P1/1r2RK2/6R1/5q2 w - - 5 53|g2f2 f1h3 f3e2 b3e3 g5e3 f7e7|2338|pin
074jX|r4rk1/ppq2p1p/2b1pPpb/3p4/3Q2N1/2N5/PPP2PPP/R3K2R b KQ - 4 15|c7f4 c3e2 f4d4 g4h6 g8h8 e2d4|2352|intermezzo sacrifice
092Dc|2r2r1k/8/7p/4Q3/5p2/4pP2/P2b2q1/1R1K1R2 b - - 4 37|h8h7 b1b7 f8f7 e5f5 h7h8 f5c8|2395|pin
0AFgI|5rk1/pp6/2pb1q2/3p2p1/3P3p/2P1Q1P1/PP1NNnKP/5R2 b - - 1 26|h4g3 e2g3 d6f4 e3f2|2352|capturingDefender interference
0B04i|rn1q1rk1/4bppp/4p3/pN1nR3/P2N4/5Q2/1P1B1PPP/4R1K1 b - - 4 19|b8d7 e5d5 e6d5 d4c6|2316|sacrifice
0BGXb|3r4/1pp3Q1/2qkpr2/7P/3p1P2/2P1P1P1/3K4/R6R w - - 2 38|g7f6 c6c3 d2e2 d4d3 e2f3 c3f6|2306|discoveredAttack
0DM9X|r1bq2k1/ppp2pb1/3p2Q1/2n5/2BN1P2/4r3/PPPK2P1/R6R b - - 1 16|d8e7 c4f7 e7f7 h1h8 g8h8 g6f7|2344|deflection pin sacrifice
0F3PE|8/kp1RQ3/pr1p1P2/2q5/2P5/1P1p4/1P3P2/1K6 w - - 0 35|e7e3 d3d2 b1c2 c5f5 c2d2 f5d7|2313|fork
0FUL2|5r1k/R1Q5/1p1N2p1/1P2p1np/4P3/6PK/5qP1/8 w - - 2 35|h3h4 f8f4 h4g5 f4g4 g5h6 f2d2|2378|mateIn3 pin sacrifice
0IHO2|r3kbQ1/p1p1q3/1p6/4P3/2p2rP1/2N4P/1P6/2KR4 b q - 1 24|a8d8 g8g6 f4f7 g6c6 e7d7 d1d7|2376|exposedKing
0IObO|5rk1/1ppq1pp1/1p1p3p/1r2p2n/RPP1P2B/3P1N1b/5PP1/3Q1RK1 b - - 0 18|d7g4 h4g3 h5g3 f2g3 b5b4 a4b4|2397|trappedPiece
0Intz|r2qkr2/1pp3p1/p1np1nb1/2bNp1B1/2B5/P2P1N1P/1PP2P2/R2QK2R w KQq - 3 13|f3h4 c5f2 e1f2 f6d5|2347|discoveredAttack
0KeNi|rn1qr1k1/pp3ppp/8/3nN3/5P2/2P5/P3Q1PP/R1B2RK1 w - - 0 15|f1d1 d5c3 d1d8 c3e2 g1f2 e8d8|2305|fork
0LNMg|2r2rk1/1pqb1ppp/p3p3/4p3/Pb2P3/1P3Q2/1BP1NP1P/R4KR1 b - - 9 19|c7c2 f3f6 c2e2 f1e2|2397|pin
0Le3t|5rk1/5ppp/p1pb4/1p6/3Pr3/1BP1NbPq/PP1Q1P1P/R3R1K1 w - - 6 22|b3d1 h3h2 g1h2 e4h4 h2g1 h4h1|2329|attraction mateIn3 pin sacrifice
0M3v7|8/8/k7/P7/K1np1P2/8/4p3/4N3 w - - 4 59|f4f5 d4d3 e1d3 c4b2 d3b2 e2e1q|2371|deflection promotion
0MTGL|r2q1rk1/pp3pbp/1np3p1/8/3PB3/4B1P1/PPP4P/R2Q1RK1 w - - 3 15|c2c3 d8e7 d1f3 a8e8|2342|clearance
0MzuM|1n4k1/r1q1bpp1/p3p2p/4P3/1p1N4/2N1Q3/PP3PPP/3R2K1 w - - 0 22|d4b5 a6b5 c3b5 c7c2 d1c1 a7d7|2338|clearance
0O9E3|6r1/6qk/B3b1rp/4p3/5p1Q/P1PP2PP/2P2P1K/R4R2 w - - 2 25|g3g4 e6g4 h3g4 g6g4 h4h3 g4h4|2333|pin
0OScd|8/8/3k1p2/4b2R/2R4P/1P1B1Kr1/2P4r/8 w - - 1 46|f3e4 f6f5 h5f5 h2h4 f5f4 h4f4|2399|deflection mateIn3
0PAuU|r1b2rk1/ppppnppp/8/q3P3/1bB2P2/2N5/PPPB2PP/R2Q1RK1 w - - 5 12|a2a3 a5c5 g1h1 b4c3 d2c3 c5c4|2341|fork
0Rqqa|2k2bnr/ppp1p1p1/7p/3N1p1Q/5P2/3P3P/P4P2/q1BK4 b - - 1 19|b7b6 h5e8 c8b7 e8d7 a1c3 d5c3|2305|fork
0T2bA|8/8/1p6/p6p/PkP4P/1P1K4/8/8 w - - 5 47|d3e4 b4b3 e4d5 b3b4 c4c5 b6c5|2390|zugzwang
0TTB5|rn3rk1/ppp3pp/1q2p3/8/4Q3/1P1BBP2/P1P3PP/b2K3R b - - 3 18|c7c5 e4h7 g8f7 h7h5 f7e7 e3c5|2325|fork
0TWRT|6r1/1b1kn3/p4Bn1/Pp1pPN2/1P1P1pK1/2PB4/5RPr/2R5 w - - 6 39|f5e7 g6e5 g4f5 h2h5 f5f4 e5d3|2336|doubleCheck
0TWnc|5rk1/pp6/6Rp/q3B1p1/4n3/2P5/P4PPP/3R2K1 b - - 4 24|g8h7 g6g7 h7h8 g7g5 a5e5 g5e5|2302|discoveredAttack
0UY0X|3q3k/3r2pp/p2bQN2/8/6P1/P6P/1B3PK1/8 b - - 0 33|d7e7 e6f5 d8a8 f2f3 g7f6 f5f6|2399|sacrifice
0V4OK|8/p5pk/2Q3p1/5pP1/4r1qP/1P1R4/P4B2/6K1 w - - 3 40|g1h2 g4e2 h2g2 e2d3|2371|fork pin
0VD5d|r4rk1/3bppbp/pq3np1/1p1Pp3/4P3/1P6/PB3PPP/RN1QRBK1 w - - 0 15|b2e5 f6g4 e5g7 b6f2 g1h1 f2h4|2332|sacrifice
0WRBf|1k1rRb1r/1b4q1/1p1p1p2/pQ1P1p1p/5P1P/2N3P1/PP3P2/R5K1 b - - 1 23|f8e7 b5b6 d8e8 c3b5 e7d8 b6a7|2332|pin sacrifice
0WRM8|4r1k1/5p2/8/7p/2p2pp1/P1B5/1P2RQ1P/1q3K2 w - - 2 41|f2e1 b1d3 e1d2 d3f3 f1g1 f3e2|2325|deflection exposedKing pin
0XHd1|8/6p1/p5kp/1p3p1P/1Pqp1Q2/P4P2/6P1/7K b - - 0 37|g6h5 g2g4 h5h4 g4f5 h4h5 f4g4|2322|discoveredAttack mateIn3
0XsOZ|r5k1/1p1qRp2/p2n2pP/3p4/7B/2p2P2/6Q1/6K1 b - - 2 43|d7c6 g2g6 f7g6 h6h7 g8h8 h4f6|2344|mateIn3 sacrifice
0YpW0|5k2/8/1p3BB1/3p1PK1/3P4/p6P/8/1b6 w - - 1 47|g5h6 b1f5 f6g7 f8e7 g6f5 a3a2|2388|sacrifice
0YxKE|8/p2r4/2RPk1p1/P6p/5K1P/8/8/8 b - - 0 47|e6f6 a5a6 f6e6 f4g5|2369|zugzwang
0YzBO|4rrk1/1p4p1/p1qnR2p/2Bp1p2/8/P2Q1P2/BP4P1/4R1K1 b - - 0 29|e8e6 d3d5 d6f7 e1e6 c6d5 a2d5|2319|intermezzo pin
0a9WT|8/5p2/2k1pP1p/1p1p4/pP1P2PP/2P5/2K5/8 b - - 0 37|c6d6 h4h5 e6e5 g4g5 h6g5 h5h6|2394|quietMove
0auss|8/5p2/2k1p2p/P5p1/1K6/6P1/5P2/8 b - - 0 39|e6e5 g3g4 e5e4 b4c4 e4e3 f2e3|2318|quietMove
0bawO|5r1k/ppq1p2p/3P2R1/2p5/2P5/3Q4/P4r1P/4R1K1 b - - 0 25|c7c6 d3c3 f8f6 d6e7|2312|pin
0bnNR|2k5/p5q1/4p3/1ppr1p2/3nQ3/8/P2R1PPP/4R1K1 w - - 0 26|e4e3 d5e5 e3e5 d4f3 g1h1 f3e5|2378|attraction pin sacrifice
0dF7N|r4r2/p1q2p1k/5Qp1/2ppRp1p/3P3P/8/PPP3PK/5R2 w - - 0 24|d4c5 a8e8 f1f5 e8e6 f6e6 f7e6|2393|pin
0dYSe|4r3/R3bkq1/2b2p2/1p6/2pP4/2Pr1P1p/PP2Q1P1/4R1K1 b - - 1 34|c6d5 e2e7 e8e7 e1e7 f7g6 e7g7|2399|skewer
0ev81|r3n3/2q3k1/p1bp2Pb/1p2p3/4P3/1B3r2/PPP1N2Q/1K5R b - - 1 25|h6e3 h2h8 g7g6 h8h5 g6f6 h5f3|2301|exposedKing fork
0fHbC|1k4rr/ppp2p2/1b1p1p2/4p2p/1P1nP3/P2P1B1q/2P2P1N/R1BQ1R1K w - - 4 17|c1e3 g8g4 f1g1 g4h4|2397|pin
0fM6v|5rk1/4bppp/p7/q2P4/b3P3/8/PQN2PPP/R2K1B1R w - - 5 21|f1d3 e7g5 d1e2 a5d2 e2f1 d2d3|2322|deflection exposedKing quietMove
0fS8N|r4rk1/pp3pp1/2qp4/6p1/3RQ3/1B4Pb/PPP4P/R6K b - - 0 23|c6d7 g3g4 a8e8 e4f3 d7c6 b3d5|2311|quietMove
0gCsF|8/1p6/p7/k4K1p/6PP/8/8/8 b - - 0 45|b7b5 g4g5 b5b4 f5e4 b4b3 e4d3|2393|quietMove
0gP2J|r1b3k1/ppp2p1p/2p5/8/3q2p1/2PPr1KP/PP4P1/RNBQ1B1R w - - 2 17|g3h2 e3h3 g2h3 d4f2 f1g2 g4g3|2331|clearance mateIn3 sacrifice
0gfBl|8/8/5pkp/4p3/2p1PPP1/2P3K1/8/8 b - - 0 40|h6h5 f4e5 f6e5 g3h4 h5g4 h4g4|2382|zugzwang
0grqH|r2qk2r/pb2ppbp/1p1p2p1/2n5/4N3/3BBN2/PPPQ1PPP/R3R1K1 b kq - 0 11|c5e4 d3e4 b7e4 e3d4 e7e5 e1e4|2330|discoveredAttack pin
0hdec|4rrk1/p5pp/2qb4/2p1pn2/1p1pN3/1P1P1RPP/PBP3Q1/4R1K1 b - - 1 24|f5e3 f3e3 d4e3 e4f6 f8f6 g2c6|2391|discoveredAttack sacrifice
0iJa6|2q1r1k1/5pb1/p5pp/8/Ppn5/2P1BP2/1PQ1B1PP/3R2K1 w - - 1 31|e3d4 b4b3 c2b3 e8e2|2381|deflection
0iyhE|q7/p5k1/1pn1b1p1/6P1/2p4Q/2P5/PP6/3R2K1 b - - 0 29|c6e5 h4d4 a8d5 d4d5 e6d5 d1d5|2375|pin
0jJ0t|8/5p1B/5p1P/2bk4/6P1/1r4B1/6K1/8 b - - 4 56|c5e3 h7e4 d5e4 h6h7|2309|sacrifice
0jYKD|8/4p3/3p4/3P1ppp/5k2/3K1P2/p5PP/N7 w - - 0 45|d3d4 h5h4 a1c2 h4h3 g2h3 f4f3|2346|deflection quietMove
0kdR6|r1bq1rk1/ppbn1pp1/2p1pn1p/4N3/2PPN2B/P2B4/1P3PPP/R2Q1RK1 b - - 3 15|d7e5 e4f6 g8h8 d4e5 c7e5 f6g4|2387|intermezzo
0lrdi|8/1p6/p2kp2p/6p1/PPK1PpP1/5P2/6P1/8 b - - 2 39|e6e5 a4a5 d6c6 b4b5 c6d6 c4b4|2316|quietMove
0ludb|6r1/1p1k2qp/2b5/p1Q2p2/3n1B2/1P1P3P/P1P2RP1/5RK1 w - - 1 31|f4e5 d4f3 g1h1 f3e5|2313|pin
0mF2R|r2k1b1r/p1p2ppp/Bp1p4/1Q1P2q1/8/3P2P1/PP3P1P/5RK1 b - - 0 16|f8e7 b5c6 a8b8 f1c1 g5c1 c6c1|2307|quietMove
0mI4w|8/8/3kppp1/1B2p3/1K2P3/2r5/R3n3/8 b - - 1 45|c3g3 a2a7 g3b3 b4b3|2310|quietMove
0mR4v|B2q1rk1/p1p2ppp/3p2n1/3N4/3bP3/1P3Q1P/P4PP1/5RK1 w - - 1 17|a8c6 g6e5 f3e2 e5c6 e2c4 d4c5|2374|fork
0nlrM|r1bQ3R/pp4q1/4nnk1/3p1p1P/5P2/2P5/P5P1/R5K1 b - - 0 35|f6h5 d8e8 g6f6 e8h5|2330|deflection skewer
0oUJY|3rrbk1/pp3ppb/5n2/2p1p1QB/P3P2N/2P1R2q/1P3P2/2R2NK1 b - - 1 27|f6e4 h5f7 g8f7 g5h5|2367|attraction sacrifice
0oZTd|r3r1k1/1ppqppbp/p1np2pB/8/3P4/P1P2N1P/RP1Q1PP1/5RK1 b - - 0 16|d7e6 d4d5 g7h6 d2h6 e6d5 f3g5|2359|fork
0pJCH|2r1k2r/p3qppp/b2bp3/3nN3/2pPP3/B1Nn2P1/P4PBP/1RQ2RK1 w k - 1 19|a3d6 d3c1 d6e7 d5c3 f1c1 c3e2|2387|capturingDefender
0pTuc|4r2k/p1p3pp/1p1bp1q1/8/3PR3/1QP2r1P/PB4P1/4R1K1 w - - 0 21|e4e6 e8e6 b3e6 g6g3 e6c8 f3f8|2376|pin
0pV9K|r4b1r/ppp1kp2/2P1bq1p/8/3N3p/8/P1P2PPP/R2QR1K1 b - - 0 16|f8g7 d4e6 f7e6 d1d7 e7f8 c6b7|2336|clearance
0plcv|r3k1r1/p1qnbpB1/2N1p2p/2Pp1b2/Q7/7P/P2N1PP1/2R2RK1 w q - 1 19|g7h6 f5h3 h6f4 g8g2 g1h1 g2g4|2305|pin
`.trim().split('\n');
