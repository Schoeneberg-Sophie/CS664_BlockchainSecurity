// Ethereum (proof-of-stake, RANDAO, DAO, Beacon Chain and Sharding)
function renderOpenQuestion(q, container, onReveal) {
  container.innerHTML = "";

  const title = document.createElement("h3");
  title.textContent = q.question;

  const pre = document.createElement("pre");
  pre.className = "code-box";
  const code = document.createElement("code");
  code.textContent = q.code; // textContent shows < > & literally
  pre.appendChild(code);

  const btn = document.createElement("button");
  btn.textContent = "Show solution";

  const solution = document.createElement("div");
  solution.className = "solution";
  solution.hidden = true;
  solution.textContent = q.solution + "\n\n" + q.explanation;

  btn.addEventListener("click", () => {
    solution.hidden = false;
    btn.disabled = true;
    if (typeof onReveal === "function") {
      onReveal();
    }
  });

  container.append(title, pre, btn, solution);
}

const quizData_13 = [
  {
    id: 1,
    type: "multiple",
    question: "What does the DAO stand for?",
    options: [
      { id: "a", text: "The A stands for anonymous, meaning users can be anonymised." },
      { id: "b", text: "The D stands for dynamic, all functions of the smart contract can be adapted by users." },
      { id: "c", text: "The D stands for decentralised, meaning it uses the blockchain system." },
      { id: "d", text: "The A stands for autonomous, meaning they are regulated not by users but by smart contracts." }
    ],
    correct: ["c", "d"],
    explanation: "DAO stands for Decentralised Autonomous Organisations that regulate transactions, membership and more via use of smart contract."
  },
  {
    id: 2,
    type: "multiple",
    question: "What are some uses of DAOs?",
    options: [
      { id: "a", text: "Charity" },
      { id: "b", text: "Postal Service" },
      { id: "c", text: "NGOs and non-profit work" },
      { id: "d", text: "Day Trading" }
    ],
    correct: ["a", "c"],
    explanation: "DAOs are often used to pool funds for charitable causes and coordinate shared, mission-driven initiatives similar to NGOs."
  },
  {
    id: 3,
    type: "single",
    question: "Why are DAOs considered transparent?",
    options: [
      { id: "a", text: "Every DAO has to publish their code of conduct." },
      { id: "b", text: "Rules can always be changed via majority consenus." },
      { id: "c", text: "Any member dissatisfied with their rules can get their ETH or tokens back." },
      { id: "d", text: "The rules are hardcoded into the smart contract and accessible to anybody." }
    ],
    correct: ["d"],
    explanation: "Every user in Ethereum can access the encoded rules in the code and decide whether or not they would like to participate in the community. Additionally, changing the rules is not possible, guaranteeing objectivity in decision-making processes."
  },
  {
    id: 4,
    type: "multiple",
    question: "How is membership commonly structured in a DAO?",
    options: [
      { id: "a", text: "Token-based membership, where holding governance tokens grants voting rights." },
      { id: "b", text: "Government-issued license, verified by a central authority." },
      { id: "c", text: "Subscription-only membership managed by a single CEO." },
      { id: "d", text: "Share-based membership, where users apply with a tribute and need approval from existing members." }
    ],
    correct: ["a", "d"],
    explanation: "DAOs commonly use token-based membership (permissionless governance tokens) or share-based membership (permissioned proposals approved by existing members for voting shares)."
  },
  {
    id: 5,
    type: "single",
    question: "How can members of a DAO vote?",
    options: [
      { id: "a", text: "Via computational power." },
      { id: "b", text: "They use a time-based system where the sooner you vote the more likely you are to succeed." },
      { id: "c", text: "Primarily via tokens." },
      { id: "d", text: "Only board members vote." }
    ],
    correct: ["c"],
    explanation: "Members of a DAO most commonly vote via tokens."
  },
  {
    id: 6,
    type: "multiple",
    question: "What common types of voting schemes exist in DAOs?",
    options: [
      { id: "a", text: "Quorum-based voting" },
      { id: "b", text: "Proof-of-work mining voting" },
      { id: "c", text: "Proof-of-stake mining voting" },
      { id: "d", text: "Quadratic voting" },
      { id: "e", text: "Delegation-based voting" },
      { id: "f", text: "Decentralised veto voting" }
    ],
    correct: ["a", "d", "e"],
    explanation: "DAOs commonly use quorum-based voting (requiring a minimum relative or absolute amount of votes), quadratic voting (voting is tied to financial ability, where voting costs increase quadratically) and delegation-based voting (where voting tasks are delegated to others)"
  },
  {
    id: 7,
    type: "single",
    question: "How did a reentrancy attack of The DAO work?",
    options: [
      { id: "a", text: "An attacker guesses the private key of a smart contract owner to drain funds directly." },
      { id: "b", text: "An attacker front-runs a transaction by paying a higher gas fee to jump ahead in the block." },
      { id: "c", text: "An attacker has a smart contract that has a receive function calling the contract again, and initiates a withdrawal of funds from another smart contract. Because there is of this receive function, the money gets withdrawn over and over again (fallback() function)." },
      { id: "d", text: "An attacker overloads a smart contract with spam transactions until its storage permanently locks." }
    ],
    correct: ["c"],
    explanation: "When ETH is sent and no receive() function exists, fallback() runs and can call withdraw() again before the balance is updated."
  },
  {
    id: 8,
    type: "single",
    question: "True or false: Ethereum Classic is a version that was not reset after The DAO reentrancy attack.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" }
    ],
    correct: ["a"],
    explanation: "Part of the Ethereum Network refused to accept the roll-back and undoing of the transactions that happened under The DAO attack, thus creating a hard fork."
  },
  {
    id: 9,
    type: "single",
    question: "Compared to Proof-of-Work, what advantages does Proof-of-Stake offer?",
    options: [
      { id: "a", text: "It eliminates the need for any network participants or validators." },
      { id: "b", text: "It guarantees zero transaction fees on every block." },
      { id: "c", text: "It relies on specialized ASIC mining rigs running at maximum heat." },
      { id: "d", text: "It consumes far less energy." }
    ],
    correct: ["d"],
    explanation: "Proof-of-Stake avoids energy-intensive mining computation by having validators stake tokens, resulting in significantly lower energy consumption than Proof-of-Work."
  },
  {
    id: 10,
    type: "multiple",
    question: "What changed when Ethereum switched to Proof-of-Stake?",
    options: [
      { id: "a", text: "Smart contracts were removed from the main network." },
      { id: "b", text: "Transaction gas fees were permanently eliminated." },
      { id: "c", text: "A new consensus layer, Beacon Chain, was added." },
      { id: "d", text: "The concept of Sharding was later added (dividing the blockchain into smaller pieces)." }
    ],
    correct: ["c", "d"],
    explanation: "Ethereum's transition to Proof-of-Stake introduced the Beacon Chain as its PoS consensus layer alongside sharding designs to improve scalability."
  },
  {
    id: 11,
    type: "single",
    question: "What is the difference between the execution layer and the consensus layer?",
    options: [
      { id: "a", text: "The execution layer handles transactions and smart contract state, while the consensus layer coordinates validators and block selection." },
      { id: "b", text: "The execution layer stores only historical blocks, while the consensus layer runs all smart contract code." },
      { id: "c", text: "The execution layer manages Proof-of-Stake validators, while the consensus layer sets user gas prices." },
      { id: "d", text: "There is no difference; both terms describe the exact same software client." }
    ],
    correct: ["a"],
    explanation: "The execution layer processes transactions and updates state via the EVM, while the consensus layer handles Proof-of-Stake consensus, validator duties, and chain finality."
  },
  {
    id: 12,
    type: "multiple",
    question: "What statements are correct?",
    options: [
      { id: "a", text: "In Proof-of-Stake, new blocks can only be proposed by registered nodes (validators)." },
      { id: "b", text: "In Proof-of-Stake, all validators must save the whole blockchain." },
      { id: "c", text: "Validators in Proof-of-Stake show they invested cryptocurrency, miners in Proof-of-Work show they invested energy." },
      { id: "d", text: "No software requirements are needed to become a validator in Proof-of-Stake." }
    ],
    correct: ["a", "c"],
    explanation: "Proof-of-Stake allows validators to distribute data among other validators and confirm the validity of the data between them."
  },
  {
    id: 13,
    type: "multiple",
    question: "What are some requirements for nodes which want to become validators?",
    options: [
      { id: "a", text: "They must be using Ethereum for at least 2 years." },
      { id: "b", text: "They must deposit 32 ETH into the deposit contract." },
      { id: "c", text: "They are not allowed to run smart contracts anymore to stay objective." },
      { id: "d", text: "They must run an execution client, a consensus client and a validator software." }
    ],
    correct: ["b", "d"],
    explanation: "Becoming an Ethereum validator requires depositing at least 32 ETH into the deposit contract and running an execution client, a consensus client, and validator client software."
  },
  {
    id: 14,
    type: "single",
    question: "What happens after a new node deposits 32 ETH to become a validator?",
    options: [
      { id: "a", text: "They immediately propose the very next block without any waiting period." },
      { id: "b", text: "Their 32 ETH is permanently burned and cannot ever be withdrawn." },
      { id: "c", text: "They join the activation queue before becoming an active validator." },
      { id: "d", text: "They are automatically assigned to mine Proof-of-Work blocks first." }
    ],
    correct: ["c"],
    explanation: "After depositing 32 ETH, a new validator enters an activation queue that paces validator onboarding per epoch to keep the network stable."
  },
  {
    id: 15,
    type: "multiple",
    question: "What happens when a validator is caught cheating (slashed)?",
    options: [
      { id: "a", text: "Their staked ETH is doubled and redistributed to miners." },
      { id: "b", text: "They receive a warning but remain an active validator with full rewards." },
      { id: "c", text: "They are forcibly exited (removed) from being an active validator." },
      { id: "d", text: "A portion of their staked ETH is burned as a financial penalty." }
    ],
    correct: ["c", "d"],
    explanation: "When a validator commits a slashable offense (such as double-signing), a portion of their staked ETH is burned and they are forcibly ejected from the validator set."
  },
  {
    id: 16,
    type: "multiple",
    question: "What are the units of time in Ethereum?",
    options: [
      { id: "a", text: "Epochs" },
      { id: "b", text: "Slots" },
      { id: "c", text: "Parsecs" },
      { id: "d", text: "Blocks" }
    ],
    correct: ["a", "b"],
    explanation: "Time is divided into slots, where one block is created for each slot. A slot lasts about 12 seconds. Additionally, an Epoch is comprised of 32 slots (or 6.4 Minutes)."
  },
  {
    id: 17,
    type: "single",
    question: "How are duties assigned to validators?",
    options: [
      { id: "a", text: "Depending on experience in the network." },
      { id: "b", text: "Randomly." },
      { id: "c", text: "Depending on the stakes involved, where higher stakes mean more important duties." },
      { id: "d", text: "They are assigned by the creator of the organisation." }
    ],
    correct: ["b"],
    explanation: ""
  },
  {
    id: 18,
    type: "multiple",
    question: "What are the types of duty a validator can be assigned in Ethereum (Proof-of-Stake)?",
    options: [
      { id: "a", text: "Proof-of-Work Miner" },
      { id: "b", text: "Proposer" },
      { id: "c", text: "Committee Member" },
      { id: "d", text: "Gas Fee Collector" }
    ],
    correct: ["b", "c"],
    explanation: "In Ethereum Proof-of-Stake, validators are assigned either as block proposers (creating new blocks) or committee members (attesting to the validity of blocks)."
  },
  {
    id: 19,
    type: "single",
    question: "What is RANDAO?",
    options: [
      { id: "a", text: "An algorithm for pseudo-randomly choosing the proposers and attesters" },
      { id: "b", text: "A cryptographic wallet that stores private keys offline in hardware." },
      { id: "c", text: "A consensus mechanism where the fastest GPU always wins the block reward." },
      { id: "d", text: "A bridge that converts ERC-20 tokens into government fiat currency." }
    ],
    correct: ["a"],
    explanation: "RANDAO generates decentralised pseudo-randomness used to help select Ethereum validator duties like block proposers and attestation committees."
  },
  {
    id: 20,
    type: "single",
    question: "How does RANDAO help make the selection of proposers and attesters unpredictable?",
    options: [
      { id: "a", text: "By letting a single central server pick validators manually each epoch." },
      { id: "b", text: "By giving every validator a fixed alphabetical rotation order." },
      { id: "c", text: "By using a coin flip performed by the highest-gas spender." },
      { id: "d", text: "By combining contributions from participants to generate a shared pseudo-random value." }
    ],
    correct: ["d"],
    explanation: "RANDAO aggregates contributions over time to produce a shared pseudorandom number used to assign validator duties without relying on a single trusted source."
  },
  {
    id: 21,
    type: "matching",
    question: "In RANDAO, how is a random number created?",
    items: [
      { id: "a", text: "Each party sends a certain amount of ETH as a pledge." },
      { id: "b", text: "The output is generated from the secret values a" },
      { id: "c", text: "Each party generates a secret value a and sends the hashed value h." },
      { id: "d", text: "Each party sends the secret value a and the smart contract checks that h = H(a)." },
      { id: "e", text: "The pledges are refunded." }
    ],
    targets: [
      { id: "1", text: "Phase 1" },
      { id: "2", text: "Phase 2" },
      { id: "3", text: "Phase 3" }
    ],
    correct: ["1-a", "1-c", "2-d", "3-e", "3-b"],
    explanation: "Correct!"
  },
  {
    id: 22,
    type: "single",
    question: "How do validators select blocks?",
    options: [
      { id: "a", text: "They vote for the most recent one." },
      { id: "b", text: "They pick blocks at random without checking their parent block." },
      { id: "c", text: "They always vote for the oldest block from the genesis slot." },
      { id: "d", text: "They only vote for blocks proposed by their own node." }
    ],
    correct: ["a"],
    explanation: "A validator takes the most recent block (e.g. block #500) that has been validated but not yet attested. They cannot take block #501 if block #500 has not been attested yet. All validators then vote on it."
  },
  {
    id: 23,
    type: "single",
    question: "In Bitcoin, blocks are only considered settled after 6 subsequent blocks. When are blocks considered settled (finalised) in Ethereum?",
    options: [
      { id: "a", text: "Immediately as soon as a single validator proposes the block." },
      { id: "b", text: "After exactly 6 subsequent blocks, identical to Bitcoin." },
      { id: "c", text: "Only after the relevant checkpoint is justified and a subsequent checkpoint is finalised." },
      { id: "d", text: "Only when the next epoch's proposer burns their 32 ETH stake." }
    ],
    correct: ["c"],
    explanation: "In Ethereum Proof-of-Stake, settlement (finality) happens through checkpoints across epochs rather than a fixed count of 6 blocks. Reverting a finalised block would require slashing at least one-third of staked ETH."
  },
  {
    id: 24,
    type: "single",
    question: "True or False: Finalising a checkpoint on the Ethereum Blockchain burns very little money.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" }
    ],
    correct: ["b"],
    explanation: "Finalising a checkpoint burns a lot of money as a mechanism to decrease the incentive for manipulating the blockchain (such as reversing the checkpoint)."
  },
  {
    id: 25,
    type: "single",
    question: "Select the correct statement.",
    options: [
      { id: "a", text: "Validators only vote on blocks once every 24 hours." },
      { id: "b", text: "Validators always vote on two checkpoints at the same time." },
      { id: "c", text: "Finality in Ethereum occurs within a single 12-second slot." },
      { id: "d", text: "Validators never check whether a block's parent is valid." }
    ],
    correct: ["b"],
    explanation: "Each Casper FFG attestation includes a vote linking a source checkpoint (latest justified checkpoint) to a target checkpoint (typically the current epoch's checkpoint), in addition to the LMD GHOST head vote."
  },
  {
    id: 26,
    type: "single",
    question: "What's the difference between a justified checkpoint and a finalised one?",
    options: [
      { id: "a", text: "A finalised checkpoint only needs a single validator's vote, while a justified one needs 100% of validators." },
      { id: "b", text: "A justified checkpoint is final and irreversible, while a finalised checkpoint can be freely replaced every slot." },
      { id: "c", text: "A justified checkpoint has already been backed by at least two-thirds of staked ETH; a finalised one is a justified checkpoint that becomes finalised when a subsequent checkpoint built on it also becomes justified." },
      { id: "d", text: "There is no difference; the two terms refer to different names for the genesis block." }
    ],
    correct: ["c"],
    explanation: "In Casper FFG, a checkpoint becomes justified when supported by at least two-thirds of active staked ETH, and becomes finalized once a following checkpoint is also justified—locking in that history unless massive stake is slashed."
  },
  {
    id: 27,
    type: "single",
    question: "What is the ERC-20?",
    options: [
      { id: "a", text: "A standard for non-fungible tokens" },
      { id: "b", text: "A standard for nodes validating blocks" },
      { id: "c", text: "A standard for fungible tokens" },
      { id: "d", text: "A rule used for finding consensus" }
    ],
    correct: ["c"],
    explanation: "The ERC-20 is a standard in Ethereum for fungible tokens."
  },
  {
    id: 28,
    type: "single",
    question: "What is the ERC-721?",
    options: [
      { id: "a", text: "A standard for non-fungible tokens" },
      { id: "b", text: "A standard for nodes validating blocks" },
      { id: "c", text: "A standard for fungible tokens" },
      { id: "d", text: "A rule used for finding consensus" }
    ],
    correct: ["a"],
    explanation: "The ERC-721 is a standard in Ethereum for non-fungible tokens."
  },
  {
    id: 29,
    type: "open",
    question: "",
    code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Vault {
    mapping(address => uint256) public balances;

    function deposit() external payable {
        balances[msg.sender] += msg.value;
    }

    function withdraw() external {
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No balance");
        (bool ok, ) = msg.sender.call{value: amount}("");
        require(ok, "Transfer failed");
        balances[msg.sender] = 0;
    }
}`,
    solution: "Reentrancy: the balance is set to 0 only AFTER the external call. An attacker contract's receive() function calls withdraw() again before the balance is reset, repeatedly draining the vault.",
    explanation: "Fix: follow checks-effects-interactions (set balances[msg.sender] = 0 before the call) or use a reentrancy guard."
  },
  {
  id: 30,
  type: "open",
  question: "",
  code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract TimelockWallet {
    mapping(address => uint256) public balances;
    mapping(address => uint256) public lockDuration;

    function extendLock(uint256 extraTime) external {
        unchecked {
            lockDuration[msg.sender] -= extraTime;
        }
    }

    function withdraw() external {
        require(lockDuration[msg.sender] == 0, "Still locked");
        uint256 amount = balances[msg.sender];
        balances[msg.sender] = 0;
        (bool ok, ) = msg.sender.call{value: amount}("");
        require(ok, "Transfer failed");
    }
}`,
  solution: "Unchecked underflow: lockDuration[msg.sender] -= extraTime is wrapped in an unchecked block. If extraTime is greater than lockDuration[msg.sender], it underflows to a huge uint256 value (or if the user sets extraTime equal to lockDuration, it reaches 0 immediately).",
  explanation: "Fix: remove the unchecked block so Solidity checks for underflow and reverts, and validate lock updates explicitly."
},
{
  id: 31,
  type: "open",
  question: "",
  code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Treasury {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    function drainTo(address payable recipient) external {
        require(tx.origin == owner, "Not owner");
        (bool ok, ) = recipient.call{value: address(this).balance}("");
        require(ok, "Transfer failed");
    }
}`,
  solution: "tx.origin phishing: drainTo checks tx.origin instead of msg.sender. If an attacker tricks the owner into calling a malicious contract that calls treasury.drainTo(attacker), tx.origin is still the owner and the check passes.",
  explanation: "Fix: check msg.sender == owner instead of tx.origin == owner, and consider pull payments or role-based access control."
},
{
  id: 32,
  type: "open",
  question: "Find the Denial of Service (DoS) vulnerability in this refund function. How could an attacker block refunds?",
  code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AuctionRefunds {
    address[] public bidders;
    mapping(address => uint256) public bids;

    function bid() external payable {
        if (bids[msg.sender] == 0) {
            bidders.push(msg.sender);
        }
        bids[msg.sender] += msg.value;
    }

    function refundAll() external {
        for (uint256 i = 0; i < bidders.length; i++) {
            address payable bidder = payable(bidders[i]);
            uint256 amount = bids[bidder];
            bids[bidder] = 0;
            (bool ok, ) = bidder.call{value: amount}("");
            require(ok, "Refund failed");
        }
    }
}`,
  solution: "DoS via revert (or gas limit): refundAll loops over all bidders and reverts the entire transaction if any single call fails. An attacker can deploy a contract that rejects ETH (reverts on receive/fallback) so require(ok) always fails and blocks everyone else's refunds.",
  explanation: "Fix: use a pull-payment pattern where each user calls a withdrawRefund() function for their own balance instead of pushing refunds in a loop."
},
{
  id: 33,
  type: "open",
  question: "",
  code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract RewardPool {
    mapping(address => uint256) public pendingRewards;

    function claim() external {
        uint256 amount = pendingRewards[msg.sender];
        require(amount > 0, "No rewards");
        pendingRewards[msg.sender] = 0;
        payable(msg.sender).send(amount);
    }
}`,
  solution: "Unchecked return value: .send(amount) returns false on failure instead of reverting. If the transfer fails (for example, due to out-of-gas or a contract rejecting ETH), pendingRewards[msg.sender] has already been set to 0 and the user loses their reward.",
  explanation: "Fix: use (bool ok, ) = msg.sender.call{value: amount}(\"\"); and require(ok, \"Transfer failed\"); (and ideally use a reentrancy guard too)."
},
  {
  id: 34,
  type: "open",
  question: "Identify the risk related to sentinel/signed-bit values in this contract and explain how to harden it.",
  code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract QuotaManager {
    mapping(address => int256) public remainingQuota;

    function setInitialQuota(address user, int256 quota) external {
        remainingQuota[user] = quota;
    }

    function consume(address user, int256 amount) external {
        // Buggy check: assumes negative/all-ones sentinel values won't bypass logic
        require(remainingQuota[user] != 0, "No quota");
        remainingQuota[user] -= amount;
    }
}`,
  solution: "Using non-zero/signed sentinel values (like -1, represented in two's complement with all bits set to 1) instead of explicit non-negative bounds allows unexpected states or signed/unsigned mismatches to bypass simple 'not equal to zero' checks.",
  explanation: "Fix: enforce explicit non-negative bounds (e.g., uint256 and require(remainingQuota[user] >= amount)) rather than relying on sentinel values or != 0 checks."
}
];
