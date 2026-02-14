// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract FeeCollector is Ownable, Pausable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    IERC20 public immutable feeToken;
    address public feeRecipient;

    uint256 public constant FEE_1_USD   = 1_000_000;
    uint256 public constant FEE_300_USD = 300_000_000;

    mapping(address => mapping(bytes32 => uint256)) private userNonces;

    event FeePaid(address indexed payer, bytes32 indexed actionId, uint256 amount, uint256 nonce);

    constructor(address _feeToken, address _feeRecipient) Ownable(msg.sender) {
        feeToken = IERC20(_feeToken);
        feeRecipient = _feeRecipient;
    }

    function payFee(bytes32 actionId, uint256 feeAmount) external whenNotPaused nonReentrant {
        require(feeAmount == FEE_1_USD || feeAmount == FEE_300_USD, "Invalid fee");
        uint256 nonce = userNonces[msg.sender][actionId]++;
        feeToken.safeTransferFrom(msg.sender, feeRecipient, feeAmount);
        emit FeePaid(msg.sender, actionId, feeAmount, nonce);
    }

    function updateFeeRecipient(address newRecipient) external onlyOwner {
        feeRecipient = newRecipient;
    }
}
