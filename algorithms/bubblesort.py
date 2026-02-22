import sys
import json

def bubble_sort(arr):
    steps = []
    n = len(arr)
    arr_copy = arr.copy()
    steps.append({"array": arr_copy.copy(), "compare": []})  # initial state

    for i in range(n):
        for j in range(0, n - i - 1):
            steps.append({"array": arr_copy.copy(), "compare": [j, j+1]})  # highlight comparison
            if arr_copy[j] > arr_copy[j + 1]:
                arr_copy[j], arr_copy[j + 1] = arr_copy[j + 1], arr_copy[j]
                steps.append({"array": arr_copy.copy(), "compare": [j, j+1]})  # after swap
    return steps

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(json.dumps({"error": "Array argument missing"}))
        sys.exit(1)

    input_array = json.loads(sys.argv[1])
    steps = bubble_sort(input_array)
    print(json.dumps(steps))
