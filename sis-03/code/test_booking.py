import unittest
from booking import can_book


class BookingTests(unittest.TestCase):
    def setUp(self):
        self.now = 540
        self.blocked = False
        self.existing = [(600, 660)]

    def test_t1_touching_end_is_allowed(self):
        result = can_book(660, 720, self.now, self.blocked, self.existing)
        self.assertIs(result, True)

    def test_t2_overlapping_interval_rejected(self):
        result = can_book(630, 690, self.now, self.blocked, self.existing)
        self.assertIs(result, False)

    def test_t3_blocked_room_rejected(self):
        result = can_book(660, 720, self.now, True, self.existing)
        self.assertIs(result, False)

    def test_t4_duration_120_allowed(self):
        result = can_book(720, 840, self.now, self.blocked, self.existing)
        self.assertIs(result, True)

    def test_t5_duration_121_rejected(self):
        result = can_book(720, 841, self.now, self.blocked, self.existing)
        self.assertIs(result, False)

    def test_t6_start_equal_to_now_rejected(self):
        result = can_book(540, 570, self.now, self.blocked, self.existing)
        self.assertIs(result, False)

    def test_t7_reversed_interval_rejected(self):
        result = can_book(720, 660, self.now, self.blocked, self.existing)
        self.assertIs(result, False)

    def test_t8_ends_at_midnight_1440_allowed(self):
        result = can_book(1380, 1440, self.now, self.blocked, self.existing)
        self.assertIs(result, True)

    def test_t9_exceeds_1440_rejected(self):
        result = can_book(1380, 1441, self.now, self.blocked, self.existing)
        self.assertIs(result, False)

    def test_t10_multiple_existing_intervals(self):
        existing = [(600, 660), (700, 760)]
        result = can_book(720, 780, self.now, self.blocked, existing)
        self.assertIs(result, False)

    def test_t11_repeated_call_does_not_mutate_existing(self):
        existing = [(600, 660)]
        snapshot = list(existing)
        first = can_book(660, 720, self.now, self.blocked, existing)
        second = can_book(660, 720, self.now, self.blocked, existing)
        self.assertIs(first, True)
        self.assertIs(second, True)
        self.assertEqual(existing, snapshot)

    def test_m3_ac1_bounds_and_order_edges(self):
        self.assertIs(can_book(-10, 20, -20, False, []), False)
        self.assertIs(can_book(600, 600, 540, False, []), False)
        self.assertIs(can_book(1440, 1450, 1400, False, []), False)

    def test_m8_ac4_enclosing_and_touching_edges(self):
        existing = [(600, 660)]
        # Candidate interval completely encloses an existing booking -> False
        self.assertIs(can_book(590, 670, 540, False, existing), False)
        # Candidate ends at existing start -> True
        self.assertIs(can_book(550, 600, 540, False, existing), True)
        # Candidate starts at existing end -> True
        self.assertIs(can_book(660, 720, 540, False, existing), True)

    def test_m10_ac5_bool_and_non_mutation(self):
        existing = [(600, 660), (700, 760)]
        before_items = list(existing)
        before_ids = [id(item) for item in existing]

        allowed = can_book(660, 700, self.now, self.blocked, existing)
        self.assertIs(type(allowed), bool)
        self.assertIs(allowed, True)
        self.assertEqual(existing, before_items)
        self.assertEqual([id(item) for item in existing], before_ids)

        rejected = can_book(630, 690, self.now, self.blocked, existing)
        self.assertIs(type(rejected), bool)
        self.assertIs(rejected, False)
        self.assertEqual(existing, before_items)
    def test_m10_ac5_generator_existing_and_strict_bool(self):
        gen = (slot for slot in [(600, 660), (700, 760)])
        res = can_book(660, 700, self.now, self.blocked, gen)
        self.assertIs(type(res), bool)
        self.assertIs(res, True)

        mutable_slots = [(600, 660)]
        before = list(mutable_slots)
        res_touch = can_book(660, 720, self.now, self.blocked, mutable_slots)
        self.assertIs(type(res_touch), bool)
        self.assertEqual(mutable_slots, before)


if __name__ == "__main__":
    unittest.main()