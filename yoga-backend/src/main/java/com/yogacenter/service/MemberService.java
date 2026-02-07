package com.yogacenter.service;

import com.yogacenter.model.Member;
import com.yogacenter.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class MemberService {
    
    private final MemberRepository memberRepository;
    
    public List<Member> getAllMembers() {
        return memberRepository.findAll();
    }
    
    public Member getMemberById(Long id) {
        return memberRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Member not found with id: " + id));
    }
    
    public Member createMember(Member member) {
        if (memberRepository.findByEmail(member.getEmail()).isPresent()) {
            throw new RuntimeException("Member with email " + member.getEmail() + " already exists");
        }
        return memberRepository.save(member);
    }
    
    public Member updateMember(Long id, Member memberDetails) {
        Member member = getMemberById(id);
        
        member.setName(memberDetails.getName());
        member.setEmail(memberDetails.getEmail());
        member.setPhone(memberDetails.getPhone());
        member.setStatus(memberDetails.getStatus());
        member.setMembershipType(memberDetails.getMembershipType());
        
        return memberRepository.save(member);
    }
    
    public void deleteMember(Long id) {
        Member member = getMemberById(id);
        memberRepository.delete(member);
    }
    
    public List<Member> searchMembers(String query) {
        return memberRepository.searchMembers(query);
    }
    
    public List<Member> getMembersByStatus(String status) {
        return memberRepository.findByStatus(status);
    }
    
    public long getActiveMembersCount() {
        return memberRepository.countByStatus("Active");
    }
}
