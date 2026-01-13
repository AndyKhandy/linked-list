class Node {
  value = null;
  nextNode = null;

  constructor(value) {
    this.value = value;
  }
}

class LinkedList {
  head = null;
  tail = null;

  append(value) {
    let newNode = new Node(value);
    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.nextNode = newNode;
      this.tail = newNode;
    }
  }

  prepend(value) {
    let newNode = new Node(value);
    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.nextNode = this.head;
      this.head = newNode;
    }
  }

  size() {
    let count = 0;
    let temp = this.head;
    while (temp !== null) {
      temp = temp.nextNode;
      count++;
    }
    return count;
  }

  getHead() {
    return this.head ?? undefined;
  }

  getTail() {
    return this.tail ?? undefined;
  }

  at(index) {
    let temp = this.head;
    let count = 0;
    while (temp != null) {
      if (count == index) {
        return temp.value;
      }
      count++;
      temp = temp.nextNode;
    }

    return undefined;
  }

  pop() {
    if (this.head === null) {
      return undefined;
    } else {
      let headValue = this.head.value;
      this.head = this.head.nextNode;
      return headValue;
    }
  }

  contains(value) {
    let temp = this.head;
    while (temp != null) {
      if (temp.value == value) {
        return true;
      }
      temp = temp.nextNode;
    }

    return false;
  }

  findIndex(value) {
    let temp = this.head;
    let index = 0;
    while (temp != null) {
      if (temp.value == value) {
        return index;
      }
      index++;
      temp = temp.nextNode;
    }
    return -1;
  }

  toString() {
    if (this.head === null) {
      return "";
    }
    let preview = ``;

    let temp = this.head;
    while (temp != null) {
      preview += `( ${temp.value} ) -> `;
      temp = temp.nextNode;
    }
    return preview + `null`;
  }

  insertAt(index, ...values) {
    let listSize = this.size();
    if (index > listSize - 1 || index < 0) {
      throw RangeError;
    }

    let temp = this.head;
    let count = 0;
    while (temp != null) {
      count++;
      if (count == index) {
        //keep track of the element after the index
        let nextElement = temp.nextNode;

        values.forEach((value) => {
          let newNode = new Node(value);
          temp.nextNode = newNode;
          temp = temp.nextNode;
        });
        temp.nextNode = nextElement;
        return;
      }
      temp = temp.nextNode;
    }
  }

  removeAt(index) {
    let size = this.size();
    if (index > size - 1 || index < 0) {
      throw RangeError;
    }

    if (index == 0) {
      this.head = this.head.nextNode;
      if (this.head === null) {
        this.tail = null;
      }
      return;
    }

    let prev = this.head;
    let temp = this.head;
    let count = 0;

    while (temp !== null) {
      if (count == index) {
        prev.nextNode = temp.nextNode;
        if ((index = this.size() - 1)) {
          this.tail = prev.nextNode;
        }
      }
      prev = temp;
      temp = temp.nextNode;
      count++;
    }
  }
}

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
console.log(list.toString());
