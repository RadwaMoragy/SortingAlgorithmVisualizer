import sys
import json

def selection_sort(arr):
    steps = []
    n = len(arr)
    
    # 1. Record Initial State
    steps.append({"array": arr.copy(), "compare": []})

    for i in range(n):
        min_idx = i
        
        # Scan the unsorted part of the array
        for j in range(i + 1, n):
            # SNAPSHOT: Comparison (Red)
            # Highlight the current minimum candidate and the number we are checking
            steps.append({
                "array": arr.copy(),
                "compare": [min_idx, j]
            })

            if arr[j] < arr[min_idx]:
                min_idx = j

        # If we found a new minimum, swap it with the first element of the unsorted part
        if min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
            
            # SNAPSHOT: After Swap (Purple)
            # The app.js detects the array change here and triggers the jump animation
            steps.append({
                "array": arr.copy(),
                "compare": [i, min_idx]
            })

    return steps

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(json.dumps({"error": "Array argument missing"}))
        sys.exit(1)

    try:
        input_array = json.loads(sys.argv[1])
        steps = selection_sort(input_array)
        print(json.dumps(steps))
    except Exception as e:
        print(json.dumps([]))