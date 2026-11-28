// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract RewindSeal {
    address public operator;
    bytes32 public root;
    uint256 public count;

    event Sealed(bytes32 root, uint256 count, uint256 at);
    event OperatorChanged(address operator);

    error NotOperator();
    error NotForward();

    constructor() {
        operator = msg.sender;
        emit OperatorChanged(msg.sender);
    }

    function seal(bytes32 next, uint256 total) external {
        if (msg.sender != operator) revert NotOperator();
        if (total <= count) revert NotForward();
        root = next;
        count = total;
        emit Sealed(next, total, block.timestamp);
    }

    function setOperator(address next) external {
        if (msg.sender != operator) revert NotOperator();
        operator = next;
        emit OperatorChanged(next);
    }
}
