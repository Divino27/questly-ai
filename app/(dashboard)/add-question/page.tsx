"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import BasicInfo from "../../../components/add-question/BasicInfo";
import QuestionEditor from "../../../components/add-question/QuestionEditor";
import MCQOptions from "../../../components/add-question/MCQOptions";
import SolutionSection from "../../../components/add-question/SolutionSection";


import {
  createQuestion,
  getQuestion,
  updateQuestion,
} from "../../../services/questionService";

export default function AddQuestionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const editId = searchParams.get("id");

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  // Basic Information
  const [board, setBoard] = useState("CBSE");
  const [grade, setGrade] = useState(6);

  const [subject, setSubject] = useState("");
  const [chapter, setChapter] = useState("");
  const [topic, setTopic] = useState("");

  const [questionType, setQuestionType] = useState("MCQ");

  const [marks, setMarks] = useState(1);

  const [difficulty, setDifficulty] = useState("Easy");

  const [bloomLevel, setBloomLevel] = useState("Remember");

  // Question
  const [learningOutcome, setLearningOutcome] = useState("");

  const [question, setQuestion] = useState("");

  // MCQ
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");

  const [correctAnswer, setCorrectAnswer] = useState("");

  // Solution
  const [solution, setSolution] = useState("");

  const [explanation, setExplanation] = useState("");

  useEffect(() => {
    if (!editId) return;

    async function loadQuestion() {
      setLoading(true);

      try {
        const data = await getQuestion(Number(editId));

        if (!data) return;

        setBoard(data.board);
        setGrade(data.grade);

        setSubject(data.subject);
        setChapter(data.chapter);
        setTopic(data.topic);

        setQuestionType(data.question_type);

        setMarks(data.marks);

        setDifficulty(data.difficulty);

        setBloomLevel(data.bloom_level);

        setLearningOutcome(data.learning_outcome);

        setQuestion(data.question);

        setOptionA(data.option_a);
        setOptionB(data.option_b);
        setOptionC(data.option_c);
        setOptionD(data.option_d);

        setCorrectAnswer(data.correct_answer);

        setSolution(data.solution);

        setExplanation(data.explanation);
      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    }

    loadQuestion();
  }, [editId]);

  async function saveQuestion() {
    setLoading(true);

    const questionData = {
      board,
      grade,
      subject,
      chapter,
      topic,
      question_type: questionType,
      question,
      option_a: optionA,
      option_b: optionB,
      option_c: optionC,
      option_d: optionD,
      correct_answer: correctAnswer,
      marks,
      difficulty,
      bloom_level: bloomLevel,
      learning_outcome: learningOutcome,
      solution,
      explanation,
    };
        try {
      if (editId) {
        await updateQuestion(Number(editId), questionData);
      } else {
        await createQuestion(questionData);
      }

      setSaved(true);

      setTimeout(() => {
        router.push("/question-bank");
      }, 1200);
    } catch (err) {
      console.error(err);
      alert("Failed to save question.");
    }

    setLoading(false);
  }

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold text-gray-800">
            {editId ? "Edit Question" : "Add Question"}
          </h1>

          <p className="text-gray-500 mt-1">
            Create and manage your question bank.
          </p>

        </div>

        <button
          onClick={saveQuestion}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          {loading
            ? "Saving..."
            : editId
            ? "Update Question"
            : "Save Question"}
        </button>

      </div>

      {saved && (

        <div className="bg-green-100 border border-green-400 text-green-700 p-4 rounded-lg">
          ✅ Question saved successfully!
        </div>

      )}

      <BasicInfo
        board={board}
        setBoard={setBoard}

        grade={grade}
        setGrade={setGrade}

        subject={subject}
        setSubject={setSubject}

        chapter={chapter}
        setChapter={setChapter}

        topic={topic}
        setTopic={setTopic}

        questionType={questionType}
        setQuestionType={setQuestionType}

        marks={marks}
        setMarks={setMarks}

        difficulty={difficulty}
        setDifficulty={setDifficulty}

        bloomLevel={bloomLevel}
        setBloomLevel={setBloomLevel}
      />

      <QuestionEditor
        learningOutcome={learningOutcome}
        setLearningOutcome={setLearningOutcome}

        question={question}
        setQuestion={setQuestion}
      />

      <MCQOptions
        optionA={optionA}
        setOptionA={setOptionA}

        optionB={optionB}
        setOptionB={setOptionB}

        optionC={optionC}
        setOptionC={setOptionC}

        optionD={optionD}
        setOptionD={setOptionD}

        correctAnswer={correctAnswer}
        setCorrectAnswer={setCorrectAnswer}
      />

      <SolutionSection
        solution={solution}
        setSolution={setSolution}

        explanation={explanation}
        setExplanation={setExplanation}
      />

    </div>
  );
}