import sys
import json

steps = []

def merge_sort(arr, start, end):
    if start >= end:
        return

    mid = (start + end) // 2

    # Recursively sort halves
    merge_sort(arr, start, mid)
    merge_sort(arr, mid + 1, end)

    # Merge the sorted halves
    merge(arr, start, mid, end)

def merge(arr, start, mid, end):
    # Create temp copies for comparison
    left_copy = arr[start : mid + 1]
    right_copy = arr[mid + 1 : end + 1]

    i = 0  # index for left_copy
    j = 0  # index for right_copy
    k = start  # index for actual array

    # Record state: We are about to merge this range
    steps.append({
        "array": list(arr), 
        "range": [start, end], # The full range being worked on
        "compare": [],
        "overwrite": -1 # No overwrite yet
    })

    while i < len(left_copy) and j < len(right_copy):
        # Record state: Comparing two specific indices
        # Calculate actual indices in global array for highlighting
        real_idx_i = start + i
        real_idx_j = mid + 1 + j
        
        steps.append({
            "array": list(arr),
            "range": [start, end],
            "compare": [real_idx_i, real_idx_j],
            "overwrite": -1
        })

        if left_copy[i] <= right_copy[j]:
            arr[k] = left_copy[i]
            i += 1
        else:
            arr[k] = right_copy[j]
            j += 1
        
        # Record state: Overwriting value at k
        steps.append({
            "array": list(arr),
            "range": [start, end],
            "compare": [], # Clear comparison
            "overwrite": k # Highlight the index being written to
        })
        k += 1

    # Copy remaining elements
    while i < len(left_copy):
        arr[k] = left_copy[i]
        steps.append({
            "array": list(arr),
            "range": [start, end],
            "compare": [],
            "overwrite": k
        })
        i += 1
        k += 1

    while j < len(right_copy):
        arr[k] = right_copy[j]
        steps.append({
            "array": list(arr),
            "range": [start, end],
            "compare": [],
            "overwrite": k
        })
        j += 1
        k += 1

if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(1)

    try:
        arr = json.loads(sys.argv[1])
        steps = []
        # Initial State
        steps.append({"array": list(arr), "range": [], "compare": [], "overwrite": -1})
        
        merge_sort(arr, 0, len(arr) - 1)
        
        # Final Sorted State
        steps.append({"array": list(arr), "range": [], "compare": [], "overwrite": -1})
        
        print(json.dumps(steps))
    except:
        print(json.dumps([]))